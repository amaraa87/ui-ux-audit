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
  "/reveal.html", "/hang.html", "/phantom.html", "/a,b", "/About", "/about", "/cafe\u0301", LONG, "/" + "日本語".repeat(40), "/layers.html", "/audit-evidence.html", "/keyboard.html", "/pinned.html",
  "/column.html", "/noviewport.html", "/reload.html", "/reload-keys.html", "/probe-fails.html", "/overlay.html", "/scroller.html", "/content.html", "/chrome.html", "/banner.html", "/aria-hidden.html", "/detail.html", "/lost.html", "/lost.html?title", "/sticky-consent.html", "/sticky-block.html", "/cut.html", "/leads.html", "/leads.html?noskip", "/leads.html?skipbutton"];

const collect = (list, dir, ...flags) => new Promise((resolve) => {
  const child = spawn(process.execPath, [path.join(here, "../skill/scripts/audit-pages.mjs"), "--base", `http://127.0.0.1:${port}`,
    "--paths-json", JSON.stringify(list), "--out", dir, ...flags, "--widths", "390"], { stdio: ["ignore", "inherit", "inherit"] });
  // A shared CI runner is slower: the first call took 140 s of 240 on GitHub's Ubuntu runner.
  const timer = setTimeout(() => { child.kill(); resolve("timeout"); }, process.env.CI ? 480000 : 240000);
  child.on("exit", (c) => { clearTimeout(timer); resolve(c); });
});
const code = await collect(paths, out);
const darkCode = await collect(["/dark.html"], path.join(out, "dark"), "--scheme", "dark", "--tab-stops", "0");
const trapCode = await collect(["/trap.html"], path.join(out, "trap"), "--tab-stops", "6");
const pressCode = await collect(["/overlay.html"], path.join(out, "press"), "--press", "button.no");
const acceptCode = await collect(["/overlay.html"], path.join(out, "accept"), "--press", "#yes");
const tabletCode = await collect(["/content.html"], path.join(out, "tablet"), "--widths", "768", "--tab-stops", "0");
const namesCode = await collect(["/press.html?icon", "/press.html?label", "/press.html?blank", "/press.html?reload", "/press.html?late", "/press.html?later", "/press.html?tick", "/press.html?untied", "/press.html?shy"], path.join(out, "names"), "--press", "#go", "--tab-stops", "0");
const wordsCode = await collect(["words", "letter", "frame", "span", "link", "bold", "heading", "drawn", "outside", "div", "plain", "linked", "hidden", "exact", "both"].map((kind) => "/press.html?" + kind), path.join(out, "words"), "--press", "text=Decline", "--tab-stops", "0");
const insideCode = await collect(["/press.html?words"], path.join(out, "inside"), "--press", "#wall >> text=Decline", "--tab-stops", "0");
const chainCode = await collect(["/press.html?exact"], path.join(out, "chain"), "--press", "text=We use cookies >> xpath=.. >> text=Decline", "--tab-stops", "0");
const spacedCode = await collect(["/press.html?spaced"], path.join(out, "spaced"), "--press", "text=Reject all >> visible=true", "--tab-stops", "0");
const badCode = await collect(["/press.html?blank"], path.join(out, "bad"), "--press", "button[id=", "--tab-stops", "0");
close();
assert.equal(code, 0, `audit-pages exit: ${code} (a timeout means a page hung the run)`);
assert.equal(darkCode, 0, `audit-pages --scheme dark exit: ${darkCode}`);
assert.equal(trapCode, 0, `audit-pages --tab-stops 6 exit: ${trapCode}`);
assert.equal(pressCode, 0, `audit-pages --press exit: ${pressCode}`);
assert.equal(acceptCode, 0, `audit-pages --press on an accept control exit: ${acceptCode}`);
assert.equal(tabletCode, 0, `audit-pages --widths 768 exit: ${tabletCode}`);
assert.deepEqual([namesCode, wordsCode, insideCode, chainCode, spacedCode, badCode], [0, 0, 0, 0, 0, 0], "audit-pages --press on the press fixture");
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
const files = fs.readdirSync(path.join(out, "390")).filter((f) => f.endsWith(".json")); // each page also has an .aria.yml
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

// Keyboard pass: Tab only, from the top of the page even though a field took focus on load. Each stop says whether
// its look changed with focus (a slow transition still counts), whether it is drawn, and whether a fixed layer sits
// over it. A label reference that points nowhere falls back to the next name. The first screen and the
// accessibility tree are saved.
const keys = read("keyboard-html").keyboard;
assert.deepEqual(keys.stops.map((s) => s.name), ["Skip to content", "Under the bar", "Default outline", "No indicator", "Slow shadow", "Search", "Date", "Find", "Go", "Embedded", "Parked off-screen"]);
assert.deepEqual(keys.stops.filter((s) => s.indicator === false).map((s) => s.where), ["a#bare"]);
// A date field holds several Tab presses and is no trap. Two controls that share a :focus-within wrapper both
// have a focus look. A frame draws its focus ring inside itself, so its look cannot be told from here.
assert.deepEqual(keys.stops.slice(6, 10).map((s) => [s.where, s.indicator]), [["input#when", true], ["input#q", true], ["button#go", true], ["iframe#frame", null]]);
assert.deepEqual(keys.stops.filter((s) => s.hidden).map((s) => s.where), ["a#parked"]);
assert.deepEqual(keys.stops.filter((s) => s.coveredBy).map((s) => [s.where, s.coveredBy]), [["a#under", "body > header"]]);
assert.deepEqual([keys.wrapped, keys.stuck, keys.skipLink], [true, null, true]);
assert.equal(read("names-html").keyboard.stops.find((s) => s.where === "body > a").name, "Cart", "a link is named by a label inside it");
assert.ok(fs.existsSync(path.join(out, "shots", "keyboard-html-390-fold.png")), "first-screen screenshot");
// One screenshot per screen, each at its own scroll offset although the page scrolls smoothly. Each screen starts
// where the band below the 60 px fixed header ended on the one before, so nothing is skipped behind the header.
const tall = read("keyboard-html").meta;
assert.deepEqual(tall.screens.slice(0, 3), [0, 784, 1568]);
assert.ok(fs.existsSync(path.join(out, "shots", `keyboard-html-390-s${String(tall.screens.length).padStart(2, "0")}.png`)), "per-screen screenshots");
assert.match(fs.readFileSync(path.join(out, "390", "names-html.aria.yml"), "utf8"), /button "Close"/);
// A small fixed header leaves most of the screen clear, and a stop that stays off-screen says why it is hidden.
assert.ok(read("keyboard-html").layers.tightest.share > 0.9);
assert.equal(keys.stops.find((s) => s.hidden).why, "off to the side");

// Pinned layers, as on a product page with a pinned picture, a buy bar and a promotion that shows on scroll.
const pinned = read("pinned-html");
// The first screen, read before scrolling: the heading is behind the buy bar, the price starts below the screen,
// and the buy button is drawn.
assert.deepEqual([pinned.fold.h1.state, pinned.fold.h1.by, pinned.fold.price.state, pinned.fold.price.text], ["covered", "div#bar", "below", "¥293,700"]);
assert.deepEqual(pinned.fold.buttons, ["Add to bag"]);
// A heading with display: contents has no box of its own and is still found, through its content: the one that
// is drawn, not the hidden one before it. The price
// carries how it is set, and type.body is the size most of the text is set in: the menu's links are more in
// number and fewer in characters.
const detail = read("detail-html");
assert.deepEqual([detail.fold.h1.state, detail.fold.h1.text], ["shown", "Example house Orange scent 30 ml"]);
assert.deepEqual([detail.fold.price.text, detail.fold.price.size, detail.fold.price.weight, detail.fold.price.colour], ["$88.00", 16, 400, "rgb(51, 51, 51)"]);
assert.deepEqual([detail.type.body, detail.type.sizes[0].value], ["16px", "14px"]);
// A consent bar held at the bottom of the window by position: sticky is the layer open on a first visit. The
// sticky header above it, taller than a tenth of the screen and with a button, is not. Nor is a sticky block in
// its own place in the page that has the word and a button: it lies over nothing.
const bar = read("sticky-consent-html").fold.overlay;
assert.deepEqual([bar.where, bar.share, bar.consent, bar.dialog], ["section#notice", 0.15, true, false]);
assert.equal(read("sticky-block-html").fold.overlay, undefined);
// A page that says it was not found is measured all the same, and says so: late in its main heading, or in its
// title. Another page does not, nor does one that keeps a hidden "Page not found" heading.
const lost = read("lost-html"), lostTitle = read("lost-html-title");
assert.deepEqual([lost.meta.status, lostTitle.meta.notFound, lostTitle.headings.h1], [200, "404 Not Found | Example shop", 0]);
// The note quotes the part of a long heading that holds the wording.
assert.equal(lost.meta.notFound, "…moved, has been renamed or is otherwise not found");
assert.deepEqual([pinned.meta.notFound, detail.meta.notFound, detail.headings.h1], [undefined, undefined, 1]);
// A sticky box counts for the part it paints (300 of its 500 px), and only once it is held at the top.
const [firstScreen, secondScreen] = pinned.layers.screens;
assert.deepEqual(firstScreen.over.map((o) => o.where), ["div#bar"]);
assert.deepEqual(secondScreen.over.map((o) => [o.where, o.top, !!o.late]), [["div#pin", 0, false], ["div#promo", 572, true], ["div#bar", 784, false]]);
assert.deepEqual(pinned.layers.tightest, { y: secondScreen.y, px: 272, share: 0.32 });
// No text is skipped: each screen's clear band starts no lower in the page than the last one's ended, also when
// the band's top edge moves down between two screens (the picture gets pinned after the first) and when the
// band is under a third of the screen.
pinned.layers.screens.forEach((s, i, all) => i && assert.ok(s.y + s.clear[0] <= all[i - 1].y + all[i - 1].clear[1] + 1, `screen ${i + 1} skips text: ${JSON.stringify(all.slice(i - 1, i + 1))}`));
// The page's layout also moves as it scrolls: the top block folds, which lifts the heading from 790 to 690 px.
// Screens follow the text, not the scroll offset, so the heading is inside the clear band of one of them.
assert.ok(pinned.layers.screens.some((s) => s.y > 50 && s.y + s.clear[0] <= 690 && 730 <= s.y + s.clear[1]), `heading not readable on any screen: ${JSON.stringify(pinned.meta.screens)}`);
// Focus: a control that slides into view a moment after taking focus is not hidden; one that takes focus behind
// the pinned picture is covered at its centre and at every corner; one that a layer covers only for a moment
// after it takes focus is not covered.
assert.deepEqual(pinned.keyboard.stops.map((s) => [s.where, s.hidden, s.coveredBy, s.coveredAll]),
  [["a#slide", false, "", undefined], ["button#far", false, "", undefined], ["button#size", false, "div#pin", true],
    ["button#tab", false, "", undefined], ["button#buy", false, "", undefined]]);
assert.equal(pinned.layers.complete, true, "the screen files reach the end of the page");

// A pinned column beside the text covers nothing. A header that a script pins once the page scrolls was drawn at
// load, so it is not late. A heading parked off to the side is not the first screen's heading.
const column = read("column-html");
assert.deepEqual([column.fold.h1.text, column.fold.h1.state], ["Visible title", "shown"]);
assert.deepEqual(column.layers.screens[1].over, [{ where: "div#head", top: 0, bottom: 40 }]);
assert.equal(column.layers.tightest.share, 0.95);
// A link that clips its content away is "not drawn", although the text inside it has a box. A labelled select is
// named by its label, not by its options.
assert.deepEqual(column.keyboard.stops.map((s) => [s.where, s.hidden, s.name]), [["body > a.vh", true, "Hidden skip"], ["select#size", false, "Size"]]);
// With no viewport setting a phone lays the page out wider and taller: the clear share is of that window.
const wide = read("noviewport-html").layers.tightest.share;
assert.ok(Math.abs(wide - 0.55) < 0.02, `clear share without a viewport setting: ${wide}`);
// A page that reloads while it is scrolled keeps its measurements, and the screen files stop there.
const reloaded = read("reload-html");
assert.ok(reloaded.type && /reloaded/.test(reloaded.meta.screensError), "measurements are kept when the screens fail");
assert.deepEqual([reloaded.keyboard, reloaded.meta.keyboardError], [null, "the page reloaded or stopped answering"]);
// A page that reloads during the keyboard pass has no pass either: the fresh page is not the one that was measured.
// The fixture has sixty links, so the pass is still running when the reload replaces the document.
const rekeyed = read("reload-keys-html");
assert.deepEqual([!!rekeyed.type, rekeyed.keyboard], [true, null]);
assert.match(rekeyed.meta.keyboardError, /^the page reloaded or stopped answering/);
// A pass that throws on a page that is still there says so, and keeps the error.
const failed = read("probe-fails-html");
assert.deepEqual([!!failed.type, failed.keyboard], [true, null]);
assert.match(failed.meta.keyboardError, /^the pass failed: .*no placeholder here/);
assert.deepEqual([reloaded.layers.screens.length, reloaded.layers.complete], [1, false]);

// A consent wall that is open as the page loads is reported once, as fold.overlay. The heading and the tab stop
// behind it say so, and the page, which cannot scroll while the wall is open, gets no screens.
const wall = read("overlay-html");
assert.deepEqual(wall.fold.overlay, { where: "div#wall", share: 1, dialog: true, consent: true, text: "We use cookies. Privacy Partners Settings Yes, I accept No, thank you", locked: true });
assert.deepEqual([wall.fold.h1.state, wall.fold.h1.by, wall.fold.h1.overlay], ["covered", "div#wall", true]);
assert.deepEqual([wall.meta.pageHeight, wall.layers, wall.meta.scroller, wall.meta.pressed], [844, null, undefined, undefined]);
assert.deepEqual(wall.keyboard.stops.map((s) => [s.name, s.coveredBy, s.overlay]), [["Story", "div#wall", true], ["Privacy", "", undefined], ["Partners", "", undefined], ["Settings", "", undefined], ["Yes, I accept", "", undefined], ["No, thank you", "", undefined]]);
// --press clicks the control that declines it, passing over a copy that is not drawn: the page behind is measured
// to its end, and the press is on record.
const behindWall = JSON.parse(fs.readFileSync(path.join(out, "press", "390", "overlay-html.json"), "utf8"));
assert.deepEqual([behindWall.meta.pressed, behindWall.fold.overlay, behindWall.fold.h1.state], [{ control: "button.no", done: true }, undefined, "shown"]);
assert.deepEqual([behindWall.layers.complete, behindWall.layers.screens[0].over], [true, [{ where: "div#bar", top: 784, bottom: 844 }]]);
// A control whose name reads as accepting is not pressed, whatever the selector looks like: the wall stays open.
const refused = JSON.parse(fs.readFileSync(path.join(out, "accept", "390", "overlay-html.json"), "utf8"));
assert.deepEqual([refused.meta.pressed, !!refused.fold.overlay], [{ control: "#yes", done: false, why: "“Yes, I accept” reads as accepting: not pressed" }, true]);
// The guard reads every name a control carries: a picture inside it, and its text when its label says something
// else. A control with no name at all is not pressed either, and a selector that cannot be read says so.
const pressedOn = (dir, kind) => JSON.parse(fs.readFileSync(path.join(out, dir, "390", `press-html-${kind}.json`), "utf8"));
assert.deepEqual(["icon", "label", "tick", "blank", "untied"].map((kind) => pressedOn("names", kind).meta.pressed.why),
  ["“Accept all” reads as accepting: not pressed", "“Accept all” reads as accepting: not pressed", "“Accept all” reads as accepting: not pressed", "the control has no name to check: not pressed", "the control has no name to check: not pressed"]);
assert.equal(pressedOn("names", "shy").meta.pressed.why, "“Akzeptieren” reads as accepting: not pressed");
assert.equal(pressedOn("words", "hidden").meta.pressed.why, "on the page but not drawn");
assert.match(pressedOn("bad", "blank").meta.pressed.why, /^the selector failed: /);
// A text selector takes the match with the least text, not a sentence or a link that holds the word. Where only the sentence
// matches, the click closes nothing, and the layer that is still open is named. A button inside a frame is pressed
// too. A button's label that reads as accepting counts for the words inside it.
const declined = { control: "text=Decline", done: true };
assert.deepEqual(["words", "link", "letter", "frame", "span"].map((kind) => pressedOn("words", kind).meta.pressed),
  [declined, declined, { ...declined, stillOpen: "div#wall" }, declined, { control: "text=Decline", done: false, why: "“Accept all” reads as accepting: not pressed" }]);
// A button goes before words of the same length or less, whether they are bold, a heading, drawn or in the page
// around its frame; one built from a div counts. A longer link wins over neither. A text part inside a longer selector is read the same way.
for (const [dir, kind] of [...["bold", "heading", "drawn", "outside", "div", "plain", "linked", "exact", "both"].map((kind) => ["words", kind]), ["inside", "words"], ["chain", "exact"], ["spaced", "spaced"]]) {
  const { meta, fold } = pressedOn(dir, kind);
  assert.deepEqual([meta.pressed, fold.overlay], [{ control: meta.pressed.control, done: true }, undefined], `${dir} ${kind}`);
}
// A press that reloads the page, at once or a moment later, is waited for and put on record: what is measured is
// the page behind the layer.
for (const kind of ["reload", "late"]) {
  const again = pressedOn("names", kind);
  assert.deepEqual([again.meta.pressed, again.fold?.overlay, again.fold?.h1.state], [{ control: "#go", done: true, reloaded: true }, undefined, "shown"], kind);
}
// A reload that comes after the wait is over would leave a capture taken on two documents: it is not kept.
const tooLate = pressedOn("names", "later");
assert.ok(!tooLate.type && /reloaded|destroyed/.test(tooLate.meta.error), JSON.stringify(tooLate.meta).slice(0, 300));
// A page built inside one fixed box that scrolls names the box. That box is no first-visit overlay, and nor is
// a fixed header that holds closed dialogs (hidden, or parked off screen), a fixed footer with a privacy link, or a
// layer on the other fixtures.
assert.equal(read("scroller-html").meta.scroller, "main#pane");
assert.deepEqual(["pinned-html", "keyboard-html", "bars-html", "layers-html", "column-html", "scroller-html", "chrome-html"].filter((slug) => read(slug).fold.overlay), []);
// A cookie banner on a page shorter than the screen is an overlay, and the page is not locked by it.
const short = read("banner-html").fold.overlay;
assert.deepEqual([short.where, short.share, short.consent, short.locked], ["div#cookies", 0.17, true, undefined]);

// Content the visitor does not get whole: a picture that did not load, one stretched past its file, text cut by
// an ellipsis or a line clamp (a short name that fits is not), and a box that scrolls inside the page (a text
// field is not one). A picture that object-fit fits into a box of another shape is not judged, one in a box of its
// own shape is, and an SVG without a size of its own did load.
const whole = read("content-html");
assert.deepEqual([whole.images.brokenTotal, whole.images.blurryTotal], [1, 2]);
assert.match(whole.images.broken[0], /^img#gone http.*\/missing-page$/);
assert.deepEqual(whole.images.blurry, ["img#soft 200px file drawn 360px wide at 2x", "img#chip 200px file drawn 300px wide at 2x"]);
assert.deepEqual([whole.content.clippedTotal, whole.content.clipped.map((x) => x.text)], [2, ["Down jacket with a detachable hood and t", "A long description that runs over two li"]]);
assert.deepEqual([whole.content.scrollBoxes, whole.content.scrollBoxesTotal], [[{ where: "div#terms", height: 120, content: 900 }], 1]);
// A button cut by a box that hides its overflow is counted: an arrow half outside a carousel, one wrapped alone
// outside its edge, both arrows in one wrapper past both edges, a button whose containing block is the box
// because of will-change or translate, and a button wider than a wrapper that hides sideways overflow (a fixed
// drawer parked beside it is no slide). Nor is a sibling of another tag, one of the same tag in other rows, or,
// for a button cut at the bottom, one out of view to the side. Arrows above a box that scrolls nowhere are
// counted (overflow-x: hidden alone makes overflow-y auto); a row that scrolls to what passes its far edge is not,
// inside a wrapper that hides sideways overflow too, and nor is a chat log that scrolls up from its bottom. An
// arrow past the start edge of a right-to-left row that scrolls is counted, and so is a button wider than a box
// that scrolls only up and down, though its bottom can be scrolled to. Slides that peek from a track or straight from the box (their last slide out of view),
// a button placed by a containing block outside the box, a row that scrolls, a closed panel, a field 2 px wider
// than its wrapper and a button in an inline box are not.
// The total, not the list (cut to fifteen), is what shows a control that should not be counted.
assert.equal(read("cut-html").content.cutControlsTotal, 13);
assert.deepEqual(read("cut-html").content.cutControls.map((x) => [x.where, x.shown]), [["button#wide", 0.71], ["button#prev", 0.58], ["button#next", 0.5], ["button#navprev", 0.5], ["button#navnext", 0.5], ["button#wc", 0.58], ["button#tr", 0.58], ["button#tag", 0.58], ["button#rows", 0.58], ["button#low", 0.5], ["button#up", 0.65], ["button#start", 0.58], ["button#broad", 0.71]]);
// A width between a phone and a desktop window is a tablet held upright: a touch screen, so tap targets are measured.
const tablet = JSON.parse(fs.readFileSync(path.join(out, "tablet", "768", "content-html.json"), "utf8"));
assert.deepEqual([tablet.meta.viewport, tablet.meta.mobileEmulation, tablet.targets.checked, tablet.targets.small.map((x) => x.label)], [{ width: 768, height: 1024 }, true, true, ["OK"]]);

// A control that can be seen inside aria-hidden content says so (ariaHidden) and is read like any other stop; one
// that is faded out is not drawn. An aria-hidden checkbox is read itself, not by
// its label. An inactive control and its label (disabled or aria-disabled) are not judged for contrast, an enabled
// one's label is.
const unannounced = read("aria-hidden-html");
assert.deepEqual(unannounced.keyboard.stops.map((s) => [s.name, s.hidden, s.why, s.ariaHidden, s.indicator]),
  [["First", false, undefined, undefined, true], ["Next slide", false, undefined, true, true], ["Closed menu", true, "not drawn", undefined, true],
    ["Faded slide", true, "not drawn", undefined, true], ["Agree", false, undefined, true, true],
    ["In stock", false, undefined, undefined, true]]);
assert.deepEqual(unannounced.colour.lowContrast.map((x) => x.where), ["label#pale"]);

// A custom element that swallows Tab is reported as a trap although the press limit ran out while it was being
// settled. A field keeps its wrapper's :focus-within look while focus is on a button in a shadow root beside it.
// A form and a field named after DOM properties do not stop the pass.
const trap = JSON.parse(fs.readFileSync(path.join(out, "trap", "390", "trap-html.json"), "utf8")).keyboard;
assert.deepEqual([trap.stuck, trap.wrapped, trap.stops.map((s) => s.name)], ["body > x-trap", false, ["First", "Odd", "Find", "Go", "Stuck here"]]);
assert.deepEqual(trap.stops.filter((s) => s.indicator === false).map((s) => s.name), []);

// --scheme dark loads the page as a visitor with a dark device setting gets it; each font size names an example.
const dark = JSON.parse(fs.readFileSync(path.join(out, "dark", "390", "dark-html.json"), "utf8"));
assert.deepEqual([dark.meta.colorScheme, dark.meta.darkSchemeRule, dark.keyboard], ["dark", true, null]);
assert.deepEqual(dark.colour.text.map((c) => c.value), ["#eeeeee"]);
assert.equal(dark.type.sizes.find((x) => x.value === "10px").example, '"Small print" body > p');

// False leads from the first eval round (leads.html). A skip link after a cookie banner's three buttons still
// counts, as it leads to main, and so does a button by its name; an in-page link to a section among the first stops
// does not.
const leads = read("leads-html");
assert.deepEqual(["leads-html", "leads-html-noskip", "leads-html-skipbutton"].map((slug) => read(slug).keyboard.skipLink), [true, false, true]);
// The slides of a slider that ignores focus while it is sliding are not hidden: they come in when focus returns after
// a rest. Five links parked in the closed drawer before them stay hidden, and take one of the five tries.
assert.deepEqual(leads.keyboard.stops.filter((s) => / slide$/.test(s.name)).map((s) => [s.name, s.hidden, s.why]), [["First slide", false, undefined], ["Second slide", false, undefined], ["Third slide", false, undefined]]);
assert.deepEqual(leads.keyboard.stops.filter((s) => s.hidden).map((s) => s.name), ["Shoes", "Bags", "Coats", "Hats", "Socks"]);
// A button label moved off with text-indent is neither counted nor checked for contrast; faint text that is drawn is.
assert.deepEqual(leads.colour.lowContrast.map((x) => x.where), ["p#faint"]);
assert.ok(!leads.type.sizes.some((x) => x.value === "13px"), JSON.stringify(leads.type.sizes));
// The price is the first amount that is not struck out.
assert.equal(leads.fold.price.text, "$1,726");
// WCAG 2.5.8 spacing: two undersized dots whose circles meet fail, one whose circle reaches a large button fails,
// one on its own passes. The denominator is every target measured.
assert.deepEqual(leads.targets.small.map((x) => [x.where, x.spacing]), [["a#d1", false], ["a#d2", false], ["a#tiny", false], ["a#lone", true]]);
assert.deepEqual([leads.targets.total, leads.targets.spacingFailTotal], [12, 3]);
// A floating pill built inside an open shadow root is a layer, named through its host as a child of it, among
// the shadow root's own children. It was there at load, and a shadow layer is never marked late.
assert.deepEqual(leads.layers.screens[0].over, [{ where: "div#shop-host > div:nth-of-type(1)", top: 744, bottom: 828 }]);

// tile-image.mjs cuts a tall screenshot into pieces at its own resolution: same width, no row left out.
const tallShot = path.join(out, "shots", "keyboard-html-390.png"), pieces = path.join(out, "pieces");
const tiled = await new Promise((resolve) => {
  let text = "";
  const child = spawn(process.execPath, [path.join(here, "../skill/scripts/tile-image.mjs"), tallShot, "--out", pieces, "--height", "1600"], { stdio: ["ignore", "pipe", "inherit"] });
  child.stdout.on("data", (d) => (text += d));
  child.on("exit", (c) => resolve({ code: c, rows: [...text.matchAll(/rows (\d+)-(\d+) of (\d+), (\d+) px wide/g)].map((m) => m.slice(1).map(Number)) }));
});
const pngSize = (f) => { const b = fs.readFileSync(f); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
const [shotWidth, shotHeight] = pngSize(tallShot);
assert.equal(tiled.code, 0, "tile-image exit");
assert.ok(tiled.rows.length > 1 && tiled.rows[0][0] === 0 && tiled.rows.at(-1)[1] === shotHeight, `pieces cover the picture: ${JSON.stringify(tiled.rows)}`);
tiled.rows.forEach((r, i, all) => i && assert.ok(r[0] <= all[i - 1][1], "no rows skipped between pieces"));
assert.deepEqual(pngSize(path.join(pieces, "keyboard-html-390-t01.png")), [shotWidth, 1600]);

fs.rmSync(out, { recursive: true, force: true });
console.log("collector ok");
