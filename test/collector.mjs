// Runs audit-pages.mjs (and so collect.js) on the local pages in test/fixtures and checks each known collector bug
// stays fixed. Local only: a throwaway server on 127.0.0.1, no outside site is opened.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { startServer } from "./server.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const { port, close } = await startServer();
const out = fs.mkdtempSync(path.join(os.tmpdir(), "uxa-test-"));
const LONG = "/" + "д".repeat(200);
const paths = ["/infinite.html", "/vitals.html", "/missing-page", "/hidden.html", "/loose-fields.html", "/stretched.html",
  "/css-import.html", "/css-unreadable.html", "/names.html", "/a/b", "/a-b", "/café", "/totals.html", "/bars.html",
  "/reveal.html", "/hang.html", "/phantom.html", "/a,b", "/About", "/about", "/cafe\u0301", LONG, "/" + "日本語".repeat(40), "/layers.html", "/audit-evidence.html"];

const code = await new Promise((resolve) => {
  const child = spawn(process.execPath, [path.join(here, "../skill/scripts/audit-pages.mjs"), "--base", `http://127.0.0.1:${port}`,
    "--paths-json", JSON.stringify(paths), "--widths", "390", "--out", out], { stdio: ["ignore", "inherit", "inherit"] });
  const timer = setTimeout(() => { child.kill(); resolve("timeout"); }, 240000);
  child.on("exit", (c) => { clearTimeout(timer); resolve(c); });
});
close();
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

// 12 A path with a comma is passed whole (--paths-json) and measured.
assert.ok(files.some((f) => /^a-b-[0-9a-f]{6}\.json$/.test(f) && read(f.slice(0, -5)).meta.url.endsWith("/a,b")), "comma path");
// 13 Totals are counted before the lists are cut.
const tot = read("totals-html");
assert.equal(tot.images.noAltTotal, 20);
assert.equal(tot.names.vagueLinksTotal, 20);
// 15 Fixed and stuck layers count only their part inside the window; a sticky box not yet stuck is left out.
const bars = read("bars-html").fixed;
assert.ok(bars.every((b) => b.share <= 1), JSON.stringify(bars));
assert.deepEqual(bars.map((b) => [b.position, b.share]).sort(), [["fixed", 1], ["sticky", 0.07]]);
// 20 A transparent scroll-reveal wrapper and a content-visibility:auto section outside menus still count.
assert.deepEqual(smallLabels("reveal-html").sort(), ["Far link", "Revealed link"]);
// 21 Case and accent variants never share a file (macOS treats them as one), and long names are cut.
assert.ok(files.includes("About.json") && files.some((f) => /^about-[0-9a-f]{6}\.json$/.test(f)), "case clash");
assert.equal(files.filter((f) => f.normalize("NFC").startsWith("café")).length, 2, "accent clash");
for (const start of ["ддд", "日本語"]) {
  const long = files.find((f) => f.startsWith(start));
  assert.ok(long && Buffer.byteLength(long) <= 220 && read(long.slice(0, -5)).type, `long ${start} name cut and measured`);
}
// Review of 912dff6: a faded fixed wrapper around a nav hides its links; closed <details> and
// hidden="until-found" content is skipped.
assert.deepEqual(smallLabels("layers-html").filter((l) => /link/i.test(l)), ["Shown link"]);
// 22 A load event held back by a hung picture still leaves a measured page.
assert.ok(read("hang-html").type, "hung load not measured");
// 23 No "(no form element)" group from hidden inputs alone.
assert.deepEqual(read("phantom-html").forms.map((f) => f.where).filter((w) => w === "(no form element)"), []);

// Visual text checks and semantic headings use different evidence.
const evidence = read("audit-evidence-html");
assert.equal(evidence.headings.h1, 1);
assert.deepEqual(evidence.headings.outline.map((h) => h.text), ["Page heading"]);
assert.equal(evidence.colour.unknownContrast, 2);
assert.deepEqual(evidence.colour.textOnImage.map((x) => x.where), ["p#photo", "p#pseudo"]);
assert.deepEqual(evidence.colour.lowContrast.map((x) => x.where), ["p#flat", "p#near"]);
assert.deepEqual(smallLabels("audit-evidence-html"), ["Go"]);
assert.ok(bars.some((b) => b.pointerEvents === "none" && b.share === 1));

fs.rmSync(out, { recursive: true, force: true });
console.log("collector ok");
