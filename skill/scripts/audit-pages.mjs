// Visit pages at several widths, run collect.js on each, save the measurements and a full-page screenshot.
// Read-only: it opens pages and scrolls; it never clicks, types or sends a form.
//
//   node audit-pages.mjs --base https://example.com --paths /,/about,/contact --widths 1280,390 --out ./audit [--get-only]
//
// Writes <out>/<width>/<slug>.json and <out>/shots/<slug>-<width>.png, then prints one summary line per page.
// Playwright is taken from the project (node_modules), else from a global @playwright/mcp install.
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const base = arg("base");
if (!base) {
  console.error("usage: node audit-pages.mjs --base <url> [--paths /,/a] [--widths 1280,390] [--out dir]");
  process.exit(2);
}
const paths = arg("paths", "/").split(",");
const widths = arg("widths", "1280,390").split(",").map(Number);
const out = path.resolve(arg("out", "./ui-ux-audit-out"));

const load = () => {
  const tries = [process.cwd() + "/", path.join(execSync("npm root -g").toString().trim(), "@playwright/mcp") + "/"];
  for (const from of tries) {
    try { return createRequire(from)("playwright"); } catch {}
  }
  throw new Error("Playwright not found: npm i -D playwright (or install @playwright/mcp globally)");
};
const { chromium } = load();
const collect = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "collect.js"), "utf8").replace(/^\s*\/\/.*$/gm, "");

// The bundled browser can lag the library version; installed Google Chrome is the fallback.
const browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" }));
fs.mkdirSync(path.join(out, "shots"), { recursive: true });
for (const width of widths) {
  const ctx = await browser.newContext({ viewport: { width, height: width <= 480 ? 844 : 900 }, deviceScaleFactor: width <= 480 ? 2 : 1, isMobile: width <= 480, hasTouch: width <= 480 });
  const page = await ctx.newPage();
  // The page's own background requests run as they would for any visitor. --get-only refuses all but GET/HEAD,
  // which can break demos and widgets that fetch with POST: a failure seen only under --get-only is not a finding.
  if (process.argv.includes("--get-only")) await page.route("**/*", (route) => (["GET", "HEAD"].includes(route.request().method()) ? route.continue() : route.abort()));
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 160)));
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
  fs.mkdirSync(path.join(out, String(width)), { recursive: true });
  for (const p of paths) {
    errors.length = 0;
    const slug = p.replace(/^\/|\/$/g, "").replace(/[^a-z0-9]+/gi, "-") || "home";
    const started = Date.now();
    const res = await page.goto(new URL(p, base).href, { waitUntil: "networkidle", timeout: 45000 }).catch((e) => ({ status: () => String(e).slice(0, 80) }));
    const loadMs = Date.now() - started;
    // Lazy pictures: load them all (in this tab only) so measurements and full-page shots are complete.
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
      scrollTo(0, 0);
      document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
      await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
    });
    await page.waitForLoadState("networkidle").catch(() => {});
    await page.waitForTimeout(800);
    const data = await page.evaluate(`(${collect})()`);
    const vitals = await page.evaluate(() => new Promise((done) => {
      let lcp = 0, cls = 0;
      new PerformanceObserver((l) => l.getEntries().forEach((e) => (lcp = e.startTime))).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => l.getEntries().forEach((e) => !e.hadRecentInput && (cls += e.value))).observe({ type: "layout-shift", buffered: true });
      setTimeout(() => done({ lcpMs: Math.round(lcp), cls: +cls.toFixed(3) }), 300);
    }));
    Object.assign(data.meta, { status: res?.status?.(), loadMs, consoleErrors: [...errors], ...vitals });
    fs.writeFileSync(path.join(out, String(width), slug + ".json"), JSON.stringify(data, null, 1));
    await page.screenshot({ path: path.join(out, "shots", `${slug}-${width}.png`), fullPage: true });
    const m = data.meta;
    console.log(`${width} ${p} status=${m.status} sizes=${data.type.sizes.length} textColours=${data.colour.text.length} surfaces=${data.colour.surfaces.length} radii=${data.shape.radii.length} buttons=${data.shape.controlLooks.length} lowContrast=${data.colour.lowContrastTotal} smallTargets=${data.targets.smallTotal} h1=${data.headings.h1} sideways=${m.sideways} lcp=${m.lcpMs}ms cls=${m.cls} tokens=${data.tokens.total}`);
  }
  await ctx.close();
}
await browser.close();
