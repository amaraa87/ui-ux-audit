// Runs audit-pages.mjs (and so collect.js) on the local pages in test/fixtures and checks each known collector bug
// stays fixed. Local only: a throwaway server on 127.0.0.1, no outside site is opened.
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const FIX = path.join(here, "fixtures");
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p === "/missing-page") { res.writeHead(404, { "content-type": "text/html" }); return res.end("<h1>Not found</h1>"); }
  const name = ["/a/b", "/a-b", "/café"].includes(p) ? "simple.html" : path.basename(p);
  const file = path.join(FIX, name);
  if (!fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": name.endsWith(".css") ? "text/css" : name.endsWith(".png") ? "image/png" : "text/html; charset=utf-8" });
  res.end(name.endsWith(".png") ? fs.readFileSync(file) : fs.readFileSync(file, "utf8").replaceAll("{{PORT}}", server.address().port));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const out = fs.mkdtempSync(path.join(os.tmpdir(), "uxa-test-"));
const paths = ["/infinite.html", "/vitals.html", "/missing-page", "/hidden.html", "/loose-fields.html", "/stretched.html",
  "/css-import.html", "/css-unreadable.html", "/names.html", "/a/b", "/a-b", "/café"];

const code = await new Promise((resolve) => {
  const child = spawn(process.execPath, [path.join(here, "../skill/scripts/audit-pages.mjs"), "--base", `http://127.0.0.1:${port}`,
    "--paths", paths.join(","), "--widths", "390", "--out", out], { stdio: ["ignore", "inherit", "inherit"] });
  const timer = setTimeout(() => { child.kill(); resolve("timeout"); }, 240000);
  child.on("exit", (c) => { clearTimeout(timer); resolve(c); });
});
server.close();
assert.equal(code, 0, `audit-pages exit: ${code} (a timeout means a page hung the run)`);
const read = (slug) => JSON.parse(fs.readFileSync(path.join(out, "390", slug + ".json"), "utf8"));
const smallLabels = (slug) => read(slug).targets.small.map((x) => x.label);

// 1 Endless scroll is capped, and the page is still measured.
assert.ok(read("infinite-html").type, "infinite page measured");
// 2 Speed is read before the scroll pass, so the late block and the push-down are not counted.
const v = read("vitals-html").meta;
assert.ok(v.cls < 0.05, `cls ${v.cls} counts a scroll-only shift`);
assert.ok(v.lcpMs > 0 && v.lcpMs < 1000, `lcp ${v.lcpMs} counts a scroll-only paint`);
// 3 An error page is saved with its status and not measured as the site.
const miss = read("missing-page");
assert.equal(miss.meta.status, 404);
assert.equal(miss.type, undefined, "404 page was measured");
// 4 Links inside a transparent menu or an off-screen drawer are not counted.
assert.deepEqual(smallLabels("hidden-html"), ["Shown small link"]);
// 5 Fields outside a <form> are checked even when the page has a form.
const loose = read("loose-fields-html").forms.find((f) => f.where === "(no form element)");
assert.ok(loose && loose.unlabelled.length === 1, "loose field not reported");
// 6 File names keep Unicode letters and never overwrite each other.
const files = fs.readdirSync(path.join(out, "390"));
assert.ok(files.includes("café.json"), "unicode slug");
assert.ok(files.includes("a-b.json") && files.some((f) => /^a-b-[0-9a-f]{6}\.json$/.test(f)), `colliding slugs: ${files}`);
// 7 A stretched link's ::after covers the card, so the card counts as the target.
assert.deepEqual(smallLabels("stretched-html"), ["Plain small link"]);
// 8 Rules in @import-ed sheets and nested @layer/@supports blocks are read; unreadable sheets make it unknown.
const css = read("css-import-html");
assert.equal(css.meta.motionReduceRule, true);
assert.ok(css.tokens.spacing.some((t) => t.startsWith("--space-4")), "token from imported sheet");
assert.equal(read("css-unreadable-html").meta.motionReduceRule, null);
// 9 Names from a child aria-label or an svg title count.
assert.deepEqual(read("names-html").names.unnamed.map((u) => u.where), ["button#nameless"]);

fs.rmSync(out, { recursive: true, force: true });
console.log("collector ok");
