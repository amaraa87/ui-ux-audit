// npm test: self-checks for the robots, verdict and precision logic.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { robotsAllows, latestVerdicts, keepCurrent, score } from "./lib.mjs";
import { writeRun, draftFindings, ruleInfo } from "./draft.mjs";

const robots = `User-agent: *\nDisallow: /cart\nDisallow: /*.pdf$\nAllow: /cart/help\n\nUser-agent: BadBot\nUser-agent: ui-ux-audit\nDisallow: /private`;
assert.equal(robotsAllows(robots, "/"), true, "our own group applies, not *");
assert.equal(robotsAllows(robots, "/private/x"), false);
assert.equal(robotsAllows(robots, "/cart"), true, "only our group counts once it exists");
assert.equal(robotsAllows("User-agent: *\nDisallow: /cart\nAllow: /cart/help", "/cart/x"), false);
assert.equal(robotsAllows("User-agent: *\nDisallow: /cart\nAllow: /cart/help", "/cart/help"), true, "longest rule wins");
assert.equal(robotsAllows("User-agent: *\nDisallow: /*.pdf$", "/a.pdf"), false);
assert.equal(robotsAllows("User-agent: *\nDisallow: /*.pdf$", "/a.pdf?x"), true);
assert.equal(robotsAllows("User-agent: *\nDisallow: /", "/"), false);
assert.equal(robotsAllows("User-agent: *\nDisallow:", "/"), true, "empty Disallow allows all");
assert.equal(robotsAllows("", "/"), true);

const lines = [
  { run: "a/1", id: "contrast:home", rule: "r1", verdict: "wrong", at: 1 },
  { run: "a/1", id: "contrast:home", rule: "r1", verdict: "correct", at: 2 },
  { run: "a/1", id: "radii:home", rule: "r2", verdict: "wrong", at: 3 },
  { run: "b/1", id: "radii:home", rule: "r2", verdict: "correct", at: 4 },
  { run: "a/1", id: "missed-5", verdict: "missed", note: "menu hides on desktop", at: 5 },
  { run: "a/1", id: "missed-6", verdict: "missed", note: "no price", at: 6 },
];
const v = latestVerdicts(lines);
assert.equal(v.length, 5, "re-marking replaces; missed notes all stay");
const s = score(v);
assert.deepEqual(s.rules.map((r) => [r.key, r.correct, r.wrong, r.precision]), [["r2", 1, 1, 0.5], ["r1", 1, 0, 1]]);
assert.equal(s.missed.length, 2);
assert.deepEqual(s.runs.find((r) => r.key === "a/1"), { key: "a/1", correct: 1, wrong: 1, precision: 0.5 });
// Rules and paths compare in one encoded form, whatever case or encoding each side used.
assert.equal(robotsAllows("User-agent: *\nDisallow: /café", "/caf%C3%A9"), false);
assert.equal(robotsAllows("User-agent: *\nDisallow: /caf%c3%a9", "/caf%C3%A9/x"), false);
assert.equal(robotsAllows("User-agent: *\nDisallow: /caf%C3%A9", "/café"), false);
assert.equal(robotsAllows("User-agent: *\nDisallow: /café", "/cafe"), true);

// A mark on a finding the run no longer produces drops out; missed notes stay.
const current = keepCurrent(v, new Map([["a/1", new Set(["contrast:home"])], ["b/1", new Set()]]));
assert.deepEqual(current.map((x) => x.id), ["contrast:home", "missed-5", "missed-6"]);

// Keyboard pass and viewport meta: each kind of problem gives its own candidate, a clean capture gives none.
const stop = (o) => ({ where: "a#x", name: "X", indicator: true, hidden: false, coveredBy: "", ...o });
const drafted = (keyboard, viewportMeta = "width=device-width") => draftFindings([{ slug: "k", data: { 1280: {
  meta: { url: "https://example.test/", width: 1280, lang: "en", title: "T", viewportMeta }, type: { sizes: [] }, colour: {}, shape: {}, keyboard } } }]).map((f) => f.id);
assert.deepEqual(drafted({ stops: [stop(), stop({ indicator: null })], stuck: null }), [], "a stop whose focus look could not be read is not a finding");
assert.match(ruleInfo("accessibility.text-contrast-sufficient").source, /contrast-minimum\.html$/, "text contrast cites the text criterion");
assert.deepEqual(drafted({ stops: [stop({ indicator: false }), stop({ hidden: true, indicator: false }), stop({ coveredBy: "header" })], stuck: "div#trap" }, "width=device-width, maximum-scale=1"),
  ["focus-indicator:k", "focus-hidden:k", "focus-obscured:k", "keyboard-trap:k", "zoom-blocked:k"]);

// First screen and pinned layers: a heading behind a layer, a buy button shown without the price, and a narrow
// clear band each give a candidate. A small header, a price below a page with no buy button, and a capture
// without these fields give none. A capture with `layers` leaves the box-size check to reading-band.
const layered = (extra) => draftFindings([{ slug: "p", data: { 390: {
  meta: { url: "https://example.test/p", width: 390, height: 844, lang: "en", title: "T", viewportMeta: "width=device-width" }, type: { sizes: [] }, colour: {}, shape: {}, ...extra } } }]);
const crowded = layered({ fixed: [{ where: "section", share: 0.62, pointerEvents: "auto" }],
  fold: { h1: { text: "Jacket", where: "h1", state: "covered", top: 811, by: "div#bar" }, price: { text: "¥293,700", where: "p#price", state: "below", top: 880 }, buttons: ["Add To My Bag"] },
  layers: { screens: [{ y: 0, clear: [205, 784], over: [] }, { y: 464, clear: [320, 608], over: [{ where: "aside", top: 608, bottom: 772, late: true }] }], tightest: { y: 464, px: 288, share: 0.34 } } });
assert.deepEqual(crowded.map((f) => f.id), ["reading-band:p", "first-screen:p", "price-first-screen:p"]);
assert.match(crowded[0].where, /^aside over 608 to 772 px, shown only after scrolling$/);
assert.match(crowded[0].evidence, /layers\.screens\[1\].*-s02\.png/);
assert.match(crowded[2].title, /“Add To My Bag” but not the price \(¥293,700\).*starts at 880 CSS px, below the 844 px screen/);
assert.deepEqual(layered({ fold: { h1: { text: "Blog", where: "h1", state: "shown", top: 120 }, price: { text: "$5", where: "p", state: "below", top: 900 }, buttons: ["Read more"] },
  layers: { screens: [{ y: 0, clear: [60, 844], over: [{ where: "header", top: 0, bottom: 60 }] }], tightest: { y: 0, px: 784, share: 0.93 } } }), []);
assert.deepEqual(layered({ fixed: [{ where: "div#cookie", share: 0.4, pointerEvents: "auto" }] }).map((f) => f.id), ["fixed-bars:p"]);
assert.deepEqual(layered({ fixed: [{ where: "div#veil", share: 1, pointerEvents: "none" }] }), [], "a layer that ignores the pointer covers nothing");
// One layer over 40% of the screen is a candidate with either kind of capture.
assert.deepEqual(layered({ layers: { screens: [{ y: 0, clear: [0, 506], over: [{ where: "div#cookie", top: 506, bottom: 844 }] }], tightest: { y: 0, px: 506, share: 0.6 } } }).map((f) => f.id), ["reading-band:p"]);
assert.deepEqual(layered({}), []);

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "uxa-redraft-"));
try {
  const options = { site: "example.test", date: "2026-12-07", widths: [1280, 390] };
  const url = "https://example.test/pricing";
  const measurement = (width) => ({ meta: { url, status: 200, width, lang: "en" }, type: { sizes: [] }, colour: {}, shape: {} });
  const large = measurement(1280);
  large.tokens = { fontSizes: ["--aside-font-size: 1rem"], radii: ["--avatar-radius: 50%"] };
  large.type.sizes = ["12px", "14px", "16px", "20px"].map((value) => ({ value }));
  large.shape.radii = ["4px", "8px"].map((value) => ({ value }));
  const small = measurement(390);
  small.targets = { smallTotal: 50, belowAATotal: 3, small: Array.from({ length: 25 }, (_, i) => ({ where: `button#b${i}`, w: 16, h: 16 })) };
  small.fixed = [{ share: 1, pointerEvents: "none" }];
  // Screen files that stop before the end of a long page are listed under Not tested.
  Object.assign(small.meta, { height: 844, pageHeight: 30000, keyboardError: "the page reloaded or stopped answering, or the pass ran past 20 s" });
  small.layers = { screens: [{ y: 0, clear: [0, 844], over: [] }, { y: 19412, clear: [0, 844], over: [] }], tightest: { y: 0, px: 844, share: 1 }, complete: false };
  const save = (width, data) => {
    const folder = path.join(dir, String(width));
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, "pricing.json"), JSON.stringify(data));
  };
  save(1280, large);
  save(390, small);
  const report = () => fs.readFileSync(path.join(dir, "report.md"), "utf8");
  const { run } = writeRun(dir, options);
  assert.deepEqual(run.findings.map((f) => f.id), ["tap-targets:pricing"]);
  assert.match(run.findings[0].where, /and 47 more$/);
  assert.deepEqual(run.passed, []);
  assert.deepEqual(run.findings[0].shots, [], "no links to screenshots that were never saved");
  assert.ok(run.notTested.some((x) => /at 390 px · the screen files stop 20256 px down a 30000 px page/.test(x)), run.notTested.join("\n"));
  assert.ok(run.notTested.some((x) => /at 390 px · no keyboard pass \(the page reloaded or stopped answering, or the pass ran past 20 s\)\.$/.test(x)), run.notTested.join("\n"));
  run.review = { passed: ["Keyboard focus returned to Filters on desktop."] };
  run.findings.push({ id: "J01", origin: "judgement", confidence: "confirmed", severity: "high", page: "pricing", category: "Navigation",
    rule: "wcag-1.4.3", title: "Tiers are unreadable", where: "main", evidence: "Checked the price labels", fix: "Adjust contrast" });
  fs.writeFileSync(path.join(dir, "findings.json"), JSON.stringify(run));

  // Both widths → one failed width → both widths. Review and valid candidates survive the capture change.
  save(1280, { meta: { url, status: 403, width: 1280 } });
  const partial = writeRun(dir, options).run;
  assert.deepEqual(partial.pages[0].captures.map((c) => c.state), ["unavailable", "captured"]);
  assert.deepEqual(partial.findings.map((f) => f.id), ["tap-targets:pricing", "J01"]);
  assert.deepEqual(partial.passed, run.review.passed);
  assert.match(report(), /1280 px · capture unavailable \(403\)/);
  assert.ok(report().indexOf("Tiers are unreadable") < report().indexOf("Candidates to verify"));
  save(1280, large);
  const full = writeRun(dir, options).run;
  assert.deepEqual(full.pages[0].captures.map((c) => c.state), ["captured", "captured"]);
  assert.deepEqual(full.findings.map((f) => f.id), ["tap-targets:pricing", "J01"]);
  assert.deepEqual(full.passed, run.review.passed);
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
console.log("ok");
