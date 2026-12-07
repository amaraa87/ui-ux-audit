// Cut a tall screenshot into screen-sized pieces at its own resolution, so small text can be read and measured.
// A long page opened as one picture is scaled down until sizes and weights can no longer be told apart.
//
//   node tile-image.mjs <picture> [--out dir] [--height 1600] [--overlap 80]
//
// Writes <out>/<name>-t01.png and up, and prints each file with the rows of the picture it holds.
// Playwright is taken from the project (node_modules), else from a global @playwright/mcp install.
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const file = process.argv[2];
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const type = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif" }[path.extname(file || "").toLowerCase()];
if (!file || !type || !fs.existsSync(file)) {
  console.error("usage: node tile-image.mjs <picture.png|jpg|webp|gif> [--out dir] [--height 1600] [--overlap 80]");
  process.exit(2);
}
const out = path.resolve(arg("out", path.dirname(file)));
const height = Number(arg("height", 1600)), overlap = Math.min(Number(arg("overlap", 80)), height - 1);
// Same lookup as audit-pages.mjs: this project's copy, then the working folder's, then a global one.
const load = () => {
  const tries = [import.meta.url, process.cwd() + "/", path.join(execSync("npm root -g").toString().trim(), "@playwright/mcp") + "/"];
  for (const from of tries) {
    try { return createRequire(from)("playwright"); } catch {}
  }
  throw new Error("Playwright not found: npm i -D playwright (or install @playwright/mcp globally)");
};
const { chromium } = load();
const browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" }));
const page = await browser.newPage({ deviceScaleFactor: 1 });
// The picture goes in as a data URI: a blank page may not load a local file.
await page.setContent(`<body style="margin:0"><img id="p" style="display:block" src="data:${type};base64,${fs.readFileSync(file).toString("base64")}">`);
const size = await page.evaluate(async () => { const p = document.getElementById("p"); await p.decode(); return { w: p.naturalWidth, h: p.naturalHeight }; });
await page.setViewportSize({ width: size.w, height: Math.min(height, size.h) });
fs.mkdirSync(out, { recursive: true });
const name = path.basename(file, path.extname(file));
for (let y = 0, i = 1; ; y += height - overlap, i++) {
  // The last piece is moved up to end at the picture's last row.
  const top = await page.evaluate((y) => { scrollTo(0, y); return Math.round(scrollY); }, y);
  const piece = path.join(out, `${name}-t${String(i).padStart(2, "0")}.png`);
  await page.screenshot({ path: piece });
  const bottom = top + Math.min(height, size.h);
  console.log(`${piece} rows ${top}-${bottom} of ${size.h}, ${size.w} px wide`);
  if (bottom >= size.h) break;
}
await browser.close();
