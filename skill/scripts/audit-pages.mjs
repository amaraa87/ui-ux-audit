// Visit pages at several widths, run collect.js on each, save the measurements and a full-page screenshot.
// Read-only: it opens pages and scrolls; it never clicks, types or sends a form.
//
//   node audit-pages.mjs --base https://example.com --paths /,/about,/contact --widths 1280,390 --out ./audit [--get-only] [--pace ms]
//
// Writes <out>/<width>/<slug>.json and <out>/shots/<slug>-<width>.png, then prints one summary line per page.
// A page that fails to load or answers 400+ gets a JSON with only meta (status, error) and is not measured.
// Playwright is taken from the project (node_modules), else from a global @playwright/mcp install.
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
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
// --paths takes a comma list; --paths-json takes a JSON array, for paths that contain commas.
const paths = arg("paths-json") ? JSON.parse(arg("paths-json")) : arg("paths", "/").split(",");
const widths = arg("widths", "1280,390").split(",").map(Number);
const out = path.resolve(arg("out", "./ui-ux-audit-out"));
const pace = Number(arg("pace", 0)); // pause between page loads, to stay polite on live sites
let loads = 0;

const load = () => {
  // This project's own copy first (from any working folder), then the working folder's, then a global one.
  const tries = [import.meta.url, process.cwd() + "/", path.join(execSync("npm root -g").toString().trim(), "@playwright/mcp") + "/"];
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
// File names: Unicode letters and digits kept. A name already taken (/a/b and /a-b, /About and /about, composed
// and decomposed accents, which clash on macOS) or one over 200 UTF-8 bytes (cut on whole characters, as
// macOS allows 255 bytes per file name) gets a 6-character hash of the path.
const slugs = [], taken = new Set();
for (const p of paths) {
  let slug = p.normalize("NFC").replace(/^\/|\/$/g, "").replace(/[^\p{L}\p{N}]+/gu, "-") || "home";
  const hash = createHash("sha1").update(p).digest("hex").slice(0, 6);
  if (Buffer.byteLength(slug) > 200) {
    let cut = "";
    for (const ch of slug) { if (Buffer.byteLength(cut + ch) > 200) break; cut += ch; }
    slug = `${cut}-${hash}`;
  }
  else if (taken.has(slug.toLowerCase())) slug = `${slug}-${hash}`;
  taken.add(slug.toLowerCase());
  slugs.push(slug);
}
// Speed is read as the page loads, before the scroll pass: scrolling brings lazy pictures into view and would
// count them (and anything they push around) as the largest paint and as layout shift.
const vitalsInit = () => {
  const supported = PerformanceObserver.supportedEntryTypes;
  let lcp = null, cls = null, sessionStart, lastShift, sessionValue = 0;
  const observe = (type, consume) => {
    if (!supported.includes(type)) return null;
    const observer = new PerformanceObserver((list) => list.getEntries().forEach(consume));
    observer.observe({ type, buffered: true });
    return () => observer.takeRecords().forEach(consume);
  };
  const lcpEntries = observe("largest-contentful-paint", (e) => { lcp = e.startTime; });
  const shiftEntries = observe("layout-shift", (e) => {
    if (e.hadRecentInput) return;
    if (lastShift !== undefined && e.startTime - lastShift < 1000 && e.startTime - sessionStart < 5000) {
      sessionValue += e.value;
    } else {
      sessionStart = e.startTime;
      sessionValue = e.value;
    }
    lastShift = e.startTime;
    cls = Math.max(cls ?? 0, sessionValue);
  });
  window.__uxaVitals = () => {
    lcpEntries?.();
    shiftEntries?.();
    return { lcpMs: lcp === null ? null : Math.round(lcp), cls: shiftEntries ? +(cls ?? 0).toFixed(3) : null };
  };
};
for (const width of widths) {
  const mobile = width <= 480;
  const viewport = { width, height: mobile ? 844 : 900 };
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
  await ctx.addInitScript(vitalsInit);
  // The page's own background requests run as they would for any visitor. --get-only refuses all but GET/HEAD,
  // which can break demos and widgets that fetch with POST: a failure seen only under --get-only is not a finding.
  if (process.argv.includes("--get-only")) await ctx.route("**/*", (route) => (["GET", "HEAD"].includes(route.request().method()) ? route.continue() : route.abort()));
  fs.mkdirSync(path.join(out, String(width)), { recursive: true });
  for (const [i, p] of paths.entries()) {
    const slug = slugs[i], url = new URL(p, base).href;
    const file = path.join(out, String(width), slug + ".json"), shot = path.join(out, "shots", `${slug}-${width}.png`);
    if (pace && loads++) await new Promise((r) => setTimeout(r, pace));
    // A fresh tab per page, so a crashed or hung page cannot take the rest of the run with it.
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 160)));
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
    try {
      const started = Date.now();
      const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
      // A picture or script that never finishes holds back the load event; the page is still measured.
      await page.waitForLoadState("load", { timeout: 15000 }).catch(() => {});
      const loadMs = Date.now() - started;
      // An error page or a failed load is not the site: save its status and screenshot, measure nothing.
      if (!res || res.status() >= 400) throw Object.assign(new Error(`status ${res ? res.status() : "none"}`), { status: res?.status() ?? null });
      await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
      const vitals = await page.evaluate(() => window.__uxaVitals?.() ?? { lcpMs: null, cls: null });
      // Lazy pictures: load them all (in this tab only) so measurements and full-page shots are complete. The cap
      // of 20 screens stops pages that keep growing as you scroll.
      await page.evaluate(async () => {
        for (let y = 0; y < Math.min(document.documentElement.scrollHeight, 20 * innerHeight); y += innerHeight / 2) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
        scrollTo(0, 0);
        document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
        await Promise.race([Promise.all([...document.images].map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 5000))]);
      });
      await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
      await page.waitForTimeout(800);
      const data = await page.evaluate(`(${collect})()`);
      Object.assign(data.meta, { status: res.status(), requestedUrl: url, viewport, browser: "Chromium", mobileEmulation: mobile,
        loadMs, consoleErrors: [...errors], ...vitals });
      fs.writeFileSync(file, JSON.stringify(data, null, 1));
      await page.screenshot({ path: shot, fullPage: true, timeout: 30000 }).catch(() => page.screenshot({ path: shot, timeout: 30000 }).catch(() => {}));
      const m = data.meta;
      console.log(`${width} ${p} status=${m.status} sizes=${data.type.sizes.length} textColours=${data.colour.text.length} surfaces=${data.colour.surfaces.length} radii=${data.shape.radii.length} buttons=${data.shape.controlLooks.length} lowContrast=${data.colour.lowContrastTotal} smallTargets=${data.targets.smallTotal} h1=${data.headings.h1} sideways=${m.sideways} lcp=${m.lcpMs}ms cls=${m.cls} tokens=${data.tokens.total}`);
    } catch (e) {
      const status = e.status !== undefined ? e.status : String(e.message || e).split("\n")[0].slice(0, 120);
      fs.writeFileSync(file, JSON.stringify({ meta: { url, width, status, error: String(e.message || e).split("\n")[0].slice(0, 200), consoleErrors: [...errors] } }, null, 1));
      await page.screenshot({ path: shot, timeout: 15000 }).catch(() => {});
      console.log(`${width} ${p} not measured: ${status}`);
    }
    await page.close().catch(() => {});
  }
  await ctx.close();
}
await browser.close();
