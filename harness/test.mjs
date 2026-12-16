// npm test: self-checks for the robots, verdict and precision logic.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { robotsAllows, latestVerdicts, keepCurrent, score, pickLinks } from "./lib.mjs";
import { writeRun, draftFindings, ruleInfo } from "./draft.mjs";

const robots = `User-agent: *\nDisallow: /cart\nDisallow: /*.pdf$\nAllow: /cart/help\n\nUser-agent: BadBot\nUser-agent: ui-ux-audit\nDisallow: /private`;
assert.equal(robotsAllows(robots, "/"), true, "our own group applies, not *");
assert.equal(robotsAllows(robots, "/private/x"), false);
// More pages for a sample: same host, one per section first, nothing private, disallowed, repeated or with a query.
const linksIn = `<a href="/shop/shoes">a</a><a href='/shop/hats'>b</a><a href="/about#team">c</a><a href="https://other.test/x">d</a><a href="/login">e</a>
  <a href="/private/area">f</a><a href="/shop/shoes?sort=1">g</a><a href="/">h</a><a href="/help/returns/policy/long/path">i</a><a href="/blog/post-1">j</a><a href="/about">k</a>`;
assert.deepEqual(pickLinks(linksIn, "https://example.test/", robots, 4), ["/shop/shoes", "/about", "/blog/post-1", "/shop/hats"]);
assert.deepEqual(pickLinks(linksIn, "https://example.test/", robots, 0), []);
// Whole words only (/research is not /search), no files, feeds or sign-out, the real href of a link, nothing from
// comments or scripts, and one entry for a path that differs only in case or a trailing slash.
const odd = `<a href="/research">a</a><a href="/designing-for-print">b</a><a href="/feed.xml">c</a><a href="/cdn-cgi/l/email-protection">d</a><a href="/logout">e</a>
  <a data-href="/tracking/out" href="/real">f</a><!-- <a href="/commented">g</a> --><script>var s = '<a href="/scripted">h</a>';</script ><!-- <a href="/commented-too">g</a> --!><a href="/About/">i</a><a href="/about">j</a><a href="/my-account/orders">k</a>`;
assert.deepEqual(pickLinks(odd, "https://example.test/", "", 9), ["/research", "/designing-for-print", "/real", "/About/"]);
// A page that was given is not picked again, however its address was written.
assert.deepEqual(pickLinks(odd, "https://example.test/", "", 9, ["/research/", "/REAL?x=1"]), ["/designing-for-print", "/About/"]);
// A given path that starts with two slashes is read as a path, not as an address: it does not stop the run.
assert.deepEqual(pickLinks(`<a href="/a">a</a>`, "https://example.test/b", "", 9, ["//", "//foo/bar"]), ["/a"]);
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
// A stop that can be seen inside aria-hidden content is its own candidate, not a hidden control, and it is still
// read for its focus look and for a layer over it.
assert.deepEqual(drafted({ stops: [stop(), stop({ ariaHidden: true })], stuck: null }), ["focus-unannounced:k"]);
assert.deepEqual(drafted({ stops: [stop(), stop({ hidden: true, why: "aria-hidden" })], stuck: null }), ["focus-unannounced:k"], "a capture from before the flag");
assert.deepEqual(drafted({ stops: [stop({ ariaHidden: true, indicator: false, coveredBy: "header" })], stuck: null }), ["focus-indicator:k", "focus-unannounced:k", "focus-obscured:k"]);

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
// A layer that shows after scrolling and floats clear of both screen edges, on more than one phone screen, is a
// candidate. One that reaches the bottom edge is a bar, and one that leaves a band of 70% or less is named by
// reading-band: neither is reported twice. A phone page without a viewport tag is a phone page all the same.
const floatLayers = (bottom) => ({ screens: [{ y: 0, clear: [60, 844], over: [{ where: "header", top: 0, bottom: 60 }] },
  ...[600, 1200].map((y) => ({ y, clear: [60, bottom - 164], over: [{ where: "header", top: 0, bottom: 60 }, { where: "aside", top: bottom - 164, bottom, late: true }] }))],
  tightest: { y: 600, px: bottom - 224, share: +((bottom - 224) / 844).toFixed(2) } });
const phone = (width, meta = {}) => ({ url: "https://example.test/p", width, height: 844, lang: "en", title: "T", viewportMeta: "width=device-width", ...meta });
const floating = (bottom, meta) => layered({ meta: phone(390, meta), layers: floatLayers(bottom) });
assert.deepEqual(floating(820).map((f) => f.id), ["floating-layer:p"]);
assert.match(floating(820)[0].title, /floats over 164 CSS px of the screen height \(19%\) on 2 of 3 screens at 390 CSS px/);
assert.match(floating(820)[0].evidence, /layers\.screens\[1\].*-s02\.png/);
assert.deepEqual(floating(844), []);
assert.deepEqual(floating(764).map((f) => f.id), ["reading-band:p"]);
assert.ok(floating(820, { width: 980, viewport: { width: 390, height: 844 } }).some((f) => f.id === "floating-layer:p"));
// Pinned from load beside the content at desktop width, floating in after a scroll on the phone: two findings.
const pinnedWide = { meta: phone(1280, { height: 900 }), type: { sizes: [] }, colour: {}, shape: {}, layers: { screens: [{ y: 0, clear: [60, 500], over: [{ where: "header", top: 0, bottom: 60 }, { where: "aside", top: 500, bottom: 900 }] }], tightest: { y: 0, px: 440, share: 0.49 } } };
assert.deepEqual(draftFindings([{ slug: "p", data: { 1280: pinnedWide, 390: { meta: phone(390), type: { sizes: [] }, colour: {}, shape: {}, layers: floatLayers(820) } } }]).map((f) => f.id), ["reading-band:p", "floating-layer:p"]);
// The same layer at two phone widths, with little room left at one of them: reading-band names it, once.
assert.deepEqual(draftFindings([{ slug: "p", data: Object.fromEntries([[390, 764], [414, 820]].map(([width, bottom]) => [width, { meta: phone(width), type: { sizes: [] }, colour: {}, shape: {}, layers: floatLayers(bottom) }])) }]).map((f) => f.id), ["reading-band:p"]);
// A price set no larger than the text around it and not in bold, beside a buy button, is a candidate, and quotes
// its colour for the eye. Bold type, a larger size, or a page with no buy button is not.
const priced = (price, buttons = ["Add To My Bag"]) => layered({ type: { sizes: [], body: "16px" },
  fold: { h1: null, price: { text: "$88.00", where: "p#price", state: "shown", top: 354, size: 16, weight: 400, colour: "rgb(46, 46, 46)", ...price }, buttons } });
assert.deepEqual(priced({}).map((f) => f.id), ["price-plain:p"]);
assert.match(priced({})[0].title, /^The price \(\$88\.00\) is set in 16 px type of weight 400, no larger than most of the page’s text \(16px\), at 390 CSS px\. Its colour is rgb\(46, 46, 46\)\.$/);
for (const set of [{ weight: 700 }, { size: 20 }]) assert.deepEqual(priced(set), [], JSON.stringify(set));
assert.deepEqual(priced({}, ["Read more"]), []);
// One layer over 40% of the screen is a candidate with either kind of capture.
assert.deepEqual(layered({ layers: { screens: [{ y: 0, clear: [0, 506], over: [{ where: "div#cookie", top: 506, bottom: 844 }] }], tightest: { y: 0, px: 506, share: 0.6 } } }).map((f) => f.id), ["reading-band:p"]);
assert.deepEqual(layered({}), []);

// A layer open on a first visit is one candidate. The heading and the focused controls behind it are named there,
// and the room it takes is not a reading-band candidate; a stop under another layer still is its own candidate.
const shut = layered({
  fold: { overlay: { where: "div#region", share: 1, text: "Where are we shipping to?" }, h1: { text: "Gifts", where: "h1", state: "covered", top: 601, by: "div#region", overlay: true }, price: null, buttons: [] },
  layers: { screens: [{ y: 0, clear: [0, 0], over: [{ where: "div#region", top: 0, bottom: 844, overlay: true }] }], tightest: { y: 0, px: 0, share: 0 } },
  keyboard: { stops: [stop({ coveredBy: "div#region", overlay: true }), stop()], stuck: null } });
assert.deepEqual(shut.map((f) => [f.id, f.rule]), [["first-visit-overlay:p", "home.no-popup-on-load"]]);
assert.equal(shut[0].title, "A layer covers 100% of the first screen at 390 CSS px as the page loads: “Where are we shipping to?”. Behind it: the main heading “Gifts” and 1 focused control of 2.");
const banner = layered({
  fold: { overlay: { where: "div#cookies", share: 0.41, consent: true, text: "We value your privacy" }, h1: { text: "Trips", where: "h1", state: "shown", top: 300 }, price: null, buttons: [] },
  layers: { screens: [{ y: 0, clear: [52, 500], over: [{ where: "div#cookies", top: 500, bottom: 844, overlay: true }] }, { y: 448, clear: [52, 500], over: [{ where: "div#cookies", top: 500, bottom: 844, overlay: true }] }], tightest: { y: 0, px: 448, share: 0.53 } },
  keyboard: { stops: [stop({ coveredBy: "div#cookies", overlay: true }), stop({ coveredBy: "header" })], stuck: null } });
assert.deepEqual(banner.map((f) => [f.id, f.rule]).sort(), [["first-visit-overlay:p", "trust.consent-banner-lets-visitors-refuse"], ["focus-obscured:p", "wcag-2.4.11"]]);
assert.match(banner.find((f) => f.id === "focus-obscured:p").title, /^1 tab stop of 2 /);
// Behind a consent wall that stops the page scrolling, focus that leaves the window is part of the same candidate.
const wall = layered({ meta: { url: "https://example.test/p", width: 390, height: 844, pageHeight: 844, lang: "en", title: "T", viewportMeta: "width=device-width" },
  fold: { overlay: { where: "div#sp", share: 1, consent: true, text: "", locked: true }, h1: null, price: null, buttons: [] }, layers: null, fixed: [{ where: "div#sp", share: 1, pointerEvents: "auto" }],
  keyboard: { stops: [stop({ hidden: true, why: "outside the window" }), stop({ coveredBy: "div#sp", overlay: true })], stuck: null } });
assert.deepEqual(wall.map((f) => f.id), ["first-visit-overlay:p"]);
// The same layer on a page shorter than the screen locks nothing, and a price behind it is its business too.
const shortPage = layered({ meta: { url: "https://example.test/p", width: 390, height: 844, pageHeight: 844, lang: "en", title: "T", viewportMeta: "width=device-width" },
  fold: { overlay: { where: "div#sp", share: 0.4, consent: true, text: "" }, h1: null, price: { text: "$120.00", where: "p", state: "covered", top: 700, by: "div#sp", overlay: true }, buttons: ["Add to cart"] }, layers: null });
assert.deepEqual(shortPage.map((f) => [f.id, /does not scroll/.test(f.title)]), [["first-visit-overlay:p", false]]);
assert.match(wall[0].title, /^A consent layer covers 100% of the first screen at 390 CSS px as the page loads\. Behind it: 1 focused control of 2\. The page does not scroll while it is open, and Tab moved focus to 1 control outside the window\.$/);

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
  small.targets = { smallTotal: 50, belowAATotal: 3, spacingFailTotal: 2, small: Array.from({ length: 25 }, (_, i) => ({ where: `button#b${i}`, w: 16, h: 16 })) };
  small.fixed = [{ share: 1, pointerEvents: "none" }];
  // Screen files that stop before the end of a long page are listed under Not tested.
  Object.assign(small.meta, { height: 844, pageHeight: 30000, keyboardError: "the pass ran past 20 s" });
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
  assert.match(run.findings[0].title, /3 have a dimension below 24 CSS px\. 2 of them sit too close to another target for the spacing exception of WCAG 2\.5\.8\.$/);
  assert.deepEqual(run.passed, []);
  assert.deepEqual(run.findings[0].shots, [], "no links to screenshots that were never saved");
  assert.ok(run.notTested.some((x) => /at 390 px · the screen files stop 20256 px down a 30000 px page/.test(x)), run.notTested.join("\n"));
  assert.ok(run.notTested.some((x) => /at 390 px · no keyboard pass \(the pass ran past 20 s\)\.$/.test(x)), run.notTested.join("\n"));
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

// Content the visitor does not get whole: one candidate each, from the width where it shows most. A capture with
// none of these fields, or with empty ones, gives none.
const partial = (width, images, content) => ({ meta: { url: "https://example.test/c", width, height: 844, lang: "en", title: "T", viewportMeta: "width=device-width" }, type: { sizes: [] }, colour: {}, shape: {},
  images: { total: 9, noAlt: [], noAltTotal: 0, ...images }, content });
const cut = draftFindings([{ slug: "c", data: {
  390: partial(390, { broken: ["img#a"], brokenTotal: 1, blurry: ["img#hero 600px file drawn 390px wide at 2x"], blurryTotal: 1 }, { clipped: [{ where: "h3.name", text: "Down jacket with" }], clippedTotal: 4, scrollBoxes: [] }),
  1280: partial(1280, { broken: [], brokenTotal: 0, blurry: ["img#hero", "img#b"], blurryTotal: 2 }, { clipped: [], clippedTotal: 0, scrollBoxes: [{ where: "div#terms", height: 200, content: 1400 }] }) } }]);
assert.deepEqual(cut.map((f) => [f.id, f.rule, f.title.match(/at (\d+) CSS px/)[1]]), [["broken-pictures:c", "performance.works-when-extras-fail", "390"], ["blurry-pictures:c", "media.sharp-images", "1280"],
  ["clipped-text:c", "content.mark-hidden-content", "390"], ["scroll-boxes:c", "content.no-scroll-box-inside-page", "1280"]]);
assert.equal(cut[0].title, "1 picture did not load at 390 CSS px.");
assert.equal(cut[3].title, "1 box in the page scrolls separately at 1280 CSS px.");
assert.equal(cut[2].where, "h3.name “Down jacket with”; and 3 more");
// The list of scroll boxes is cut to ten: the count and "and N more" come from the total.
const many = draftFindings([{ slug: "c", data: { 390: partial(390, {}, { clipped: [], clippedTotal: 0, scrollBoxes: [{ where: "div#a", height: 100, content: 900 }], scrollBoxesTotal: 12 }) } }]);
assert.deepEqual([many[0].title, many[0].where], ["12 boxes in the page scroll separately at 390 CSS px.", "div#a (100 px box, 900 px of content); and 11 more"]);
assert.deepEqual(draftFindings([{ slug: "c", data: { 390: partial(390, { broken: [], brokenTotal: 0, blurry: [], blurryTotal: 0 }, { clipped: [], clippedTotal: 0, scrollBoxes: [] }), 1280: partial(1280, {}, undefined) } }]), []);
// A control cut by a box around it: one candidate, from the width with the most.
const arrows = draftFindings([{ slug: "c", data: { 390: partial(390, {}, { cutControls: [{ where: "button#prev", name: "Previous", shown: 0.58, by: "div.box" }, { where: "button#next", name: "", shown: 0.5, by: "div.box" }], cutControlsTotal: 2 }),
  1280: partial(1280, {}, { cutControls: [], cutControlsTotal: 0 }) } }]);
assert.deepEqual(arrows.map((f) => [f.id, f.rule, f.title, f.where]), [["cut-controls:c", "performance.no-overlap-at-any-width", "2 controls are partly cut off by a box around them at 390 CSS px.",
  "button#prev “Previous” (58% shown, cut by div.box); button#next (50% shown, cut by div.box)"]]);

// A capture taken behind a first-visit layer, or of a page that scrolls inside a box, says so under Not tested.
const behind = fs.mkdtempSync(path.join(os.tmpdir(), "uxa-overlay-"));
try {
  const capture = (meta, extra) => ({ meta: { url: "https://example.test/", status: 200, width: 390, height: 844, pageHeight: 844, lang: "en", title: "T", viewportMeta: "width=device-width", ...meta },
    type: { sizes: [] }, colour: {}, shape: {}, layers: null, ...extra });
  fs.mkdirSync(path.join(behind, "390"));
  fs.writeFileSync(path.join(behind, "390", "home.json"), JSON.stringify(capture({ pressed: { control: "#no", done: false, why: "not on the page" } }, { fold: { overlay: { where: "div#sp", share: 1, consent: true, text: "", locked: true }, h1: null, price: null, buttons: [] } })));
  fs.writeFileSync(path.join(behind, "390", "app.json"), JSON.stringify(capture({ url: "https://example.test/app", scroller: "main#pane", pressed: { control: "#no", done: true } }, { keyboard: { stops: [{}, {}], wrapped: false, stuck: null } })));
  fs.writeFileSync(path.join(behind, "390", "gone.json"), JSON.stringify(capture({ url: "https://example.test/gone", notFound: "404 Not Found | Example" })));
  const gaps = writeRun(behind, { site: "example.test", date: "2026-12-07", widths: [390] }).run.notTested;
  assert.ok(gaps.includes("https://example.test/gone · the page says it was not found (“404 Not Found | Example”) and was served with status 200: the measurements and candidates for this address describe that error page. Check the address."), gaps.join("\n"));
  assert.ok(gaps.some((x) => /^https:\/\/example\.test\/ at 390 px · measured with the layer that opens on a first visit still open; at 390 px the page does not scroll .* --press /.test(x)), gaps.join("\n"));
  assert.ok(gaps.some((x) => /^https:\/\/example\.test\/app at 390 px · the page itself does not scroll: its content scrolls inside main#pane\./.test(x)), gaps.join("\n"));
  // A keyboard pass that ran out of presses says the rest of the tab order was not walked.
  assert.ok(gaps.includes("https://example.test/app at 390 px · the keyboard pass ran out of presses before the end of the tab order: the rest was not walked."), gaps.join("\n"));
  // A capture made with --press says what was pressed, or why the press did not happen.
  assert.ok(gaps.includes("https://example.test/app at 390 px · measured after pressing #no: what opens on a first visit is not in this capture."), gaps.join("\n"));
  assert.ok(gaps.includes("https://example.test/ at 390 px · the press on #no did not happen (not on the page)."), gaps.join("\n"));
  // A press that reloaded the page at one width and not at another gives a note for each.
  for (const [width, pressed] of [[390, { control: "#no", done: true, reloaded: true }], [768, { control: "#no", done: true, stillOpen: "div#sp" }], [1280, { control: "#no", done: true }]]) {
    fs.mkdirSync(path.join(behind, "two", String(width)), { recursive: true });
    fs.writeFileSync(path.join(behind, "two", String(width), "home.json"), JSON.stringify(capture({ width, pressed })));
  }
  const two = writeRun(path.join(behind, "two"), { site: "example.test", date: "2026-12-07", widths: [390, 768, 1280] }).run.notTested;
  assert.ok(two.includes("https://example.test/ at 768 px · measured after pressing #no, with a layer still open over the page: check that the press closed the one you meant."), two.join("\n"));
  assert.ok(two.includes("https://example.test/ at 1280 px · measured after pressing #no: what opens on a first visit is not in this capture."), two.join("\n"));
  assert.ok(two.includes("https://example.test/ at 390 px · measured after pressing #no, which reloaded the page: what opens on a first visit is not in this capture, and the status and load figures are from before the press."), two.join("\n"));
} finally {
  fs.rmSync(behind, { recursive: true, force: true });
}
console.log("ok");
