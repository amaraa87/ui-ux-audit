// Visit pages at several widths, run collect.js on each, save the measurements, screenshots, the accessibility
// tree and a keyboard pass.
// Read-only: it opens pages, scrolls and presses Tab; it never clicks, types text, presses Enter or sends a form.
// The one exception is --press, which the person running it has to ask for.
//
//   node audit-pages.mjs --base https://example.com --paths /,/about,/contact --widths 1280,390 --out ./audit
//     [--get-only] [--pace ms] [--tab-stops 60] [--scheme dark] [--reduced-motion] [--press <selector>]
//
// A width up to 480 is captured as a phone (844 high), up to 1024 as a tablet held upright (1024 high), both as
// touch screens at 2x; a wider one as a desktop window (900 high).
// --scheme and --reduced-motion load the pages as a visitor with that device setting gets them. Give such a
// capture its own --out folder, to compare with the default one.
// --press clicks one control once after each page loads, before anything is measured: the control that declines
// or closes a layer open on a first visit (a consent banner, a region or newsletter dialog), so the page behind
// it can be measured. It takes a CSS selector or a Playwright text selector ("text=No, thank you") and looks in
// every frame. A control with a name that reads as accepting ("Accept all", "I agree"), or with no name to read,
// is not pressed. The choice is sent to the site, so use it on purpose, with its own --out folder; the default
// capture, with the layer open, is what a first-time visitor gets.
//
// Per page and width it writes, then prints one summary line:
//   <out>/<width>/<slug>.json        measurements (collect.js), load data, `fold` (heading, price and buttons on the
//                                    first screen, and `overlay`: a layer open over the page as it loads), `layers`
//                                    (what fixed and pinned layers cover on each screen) and `keyboard` (the tab stops)
//   <out>/<width>/<slug>.aria.yml    the accessibility tree: roles and accessible names as assistive software gets them
//   <out>/shots/<slug>-<width>-fold.png  the first screen as it loads, before any scrolling
//   <out>/shots/<slug>-<width>.png       the full page after lazy content has loaded
//   <out>/shots/<slug>-<width>-s01.png   the same, one screen per file (up to 24), for pages taller than one screen.
//                                        Each starts where the band left clear by fixed layers ended on the one before.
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
const tabStops = Number(arg("tab-stops", 60)); // Tab presses in the keyboard pass; 0 skips it
const prefers = { colorScheme: arg("scheme", "light"), reducedMotion: process.argv.includes("--reduced-motion") ? "reduce" : "no-preference" };
const press = arg("press", "");
// A name that says yes to the site and does not say no: such a control is not pressed. This is a guard on common
// wording in a few languages, not a guarantee: the person who names the control answers for the choice.
const accepts = (name) => /^(yes|ok(ay)?)\b|accept|agree|allow|consent|got it|understand|akzeptier|zustimm|einverstanden|accepter|aceptar|accett|同意|承諾|동의|зөвшөөр/i.test(name) &&
  !/\b(not|don.?t|never|without|dis\w+|reject|decline|refuse|deny|necessary|essential|required|only|sans|ohne|sin|senza|nur)\b|拒否|しない|татгалз/i.test(name);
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
// The first screen as it loads, read before anything scrolls: whether the main heading and the first price after it
// are drawn there, below it, or behind a fixed or sticky layer, and which buttons outside the site header are drawn.
// Elements are parked on the window; foldNames turns them into selectors once collect.js has run.
const foldProbe = () => {
  const W = innerWidth, H = innerHeight, parked = (window.__uxaFold = []);
  const park = (el) => parked.push(el) - 1;
  // An element with display: contents has no box of its own: its content is measured, and it is drawn when it
  // is not hidden itself and the nearest parent with a box is drawn.
  const bare = (el) => getComputedStyle(el).display === "contents";
  const boxOf = (el) => { if (!bare(el)) return el.getBoundingClientRect(); const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); };
  const seen = (el) => (bare(el) ? getComputedStyle(el).visibility === "visible" && (!el.parentElement || seen(el.parentElement))
    : el.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true }) ?? true);
  const drawn = (el) => { const r = boxOf(el); return r.width > 1 && r.height > 1 && seen(el); };
  // Off to the side is not on the first screen: a heading parked at left: -9999px, a carousel's next slide.
  const here = (el) => { const r = boxOf(el); return r.right > 0 && r.left < W && drawn(el); };
  const inWindow = (el) => { const r = boxOf(el); return here(el) && r.bottom > 0 && r.top < H; };
  const chrome = "header, nav, footer, aside, [role=banner], [role=navigation], [role=contentinfo], [role=complementary]";
  // What is drawn as the page loads: a fixed layer that holds none of it showed up later and is reported as late.
  window.__uxaAtLoad = new Set([...document.body.querySelectorAll("*")].filter(drawn));
  const words = (el, n) => (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, n);
  // What is open over the page as it loads: a dialog or a consent layer that takes a tenth of the screen, or a
  // plain fixed layer that takes half of it and lies over other content. A consent layer can also be a bar held
  // in the window by position: sticky. The largest one counts. Not an overlay:
  // a background (nothing of it is on top at its centre), a fixed layer with nothing beneath it (a pinned half of
  // the layout, a page built inside one fixed wrapper) and a wrapper that holds most of the page's links.
  const dialogs = '[role=dialog], [role=alertdialog], dialog[open], [aria-modal="true"]';
  // A consent layer: a consent tool's id or class, or wording about cookies or consent beside a choice to make.
  const consentTool = /onetrust|sp_message|didomi|usercentrics|cookiebot|truste|cookie|consent|gdpr/i, consentText = /cookie|consent|クッキー|同意/i;
  const choice = "button, [role=button], input[type=button], input[type=submit], iframe";
  let overlay = null;
  for (const el of document.body.querySelectorAll("*")) {
    const s = getComputedStyle(el);
    // A sticky header or filter bar is part of the page: a sticky bar counts only as a consent layer that lies
    // over other content (below).
    const bar = s.position === "sticky" && !el.matches(`${dialogs}, header, nav, [role=banner], [role=navigation]`);
    if ((s.position !== "fixed" && !bar && !el.matches(dialogs)) || s.pointerEvents === "none" || !drawn(el)) continue;
    const r = boxOf(el), x = Math.max(r.left, 0), y = Math.max(r.top, 0);
    const w = Math.min(r.right, W) - x, h = Math.min(r.bottom, H) - y;
    if (w <= 0 || h <= 0) continue;
    const share = +((w * h) / (W * H)).toFixed(2);
    // A dialog that is closed does not make its holder one: a menu kept inside a fixed header, hidden there or
    // parked outside the window.
    const dialog = !!(el.matches(dialogs) || el.closest(dialogs) || [...el.querySelectorAll(dialogs)].some(inWindow));
    const text = words(el, 80) || el.getAttribute("aria-label") || el.querySelector("iframe[title]")?.title || "";
    const consent = consentTool.test(`${el.id} ${el.getAttribute("class") || ""}`) || (consentText.test(text) && !!el.querySelector(choice));
    if ((bar && !consent) || share < (dialog || consent ? 0.1 : 0.5) || (overlay && share <= overlay.share)) continue;
    const onTop = document.elementFromPoint(x + w / 2, y + h / 2);
    if (!onTop || !el.contains(onTop)) continue;
    if (bar || (!dialog && !consent)) {
      const beneath = [[0.5, 0.5], [0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]]
        .some(([fx, fy]) => document.elementsFromPoint(x + w * fx, y + h * fy).some((e) => !el.contains(e) && !e.contains(el)));
      if (!beneath || (!consent && document.links.length > 3 && el.querySelectorAll("a[href]").length > document.links.length / 2)) continue;
    }
    overlay = { el, share, dialog, consent, text };
  }
  window.__uxaOverlay = overlay?.el || null;
  // Locked: the page cannot scroll while the overlay is open, although content lies below the window.
  const locked = !!overlay && document.documentElement.scrollHeight <= H + 1 &&
    [...window.__uxaAtLoad].some((e) => !overlay.el.contains(e) && boxOf(e).top > H);
  const ofOverlay = (layer) => !!overlay && (overlay.el === layer || overlay.el.contains(layer) || layer.contains(overlay.el));
  const place = (el) => {
    const r = boxOf(el), y = r.top + r.height / 2, top = Math.round(r.top);
    if (y >= H) return { state: "below", top };
    const hit = document.elementFromPoint(Math.min(Math.max(r.left + r.width / 2, 0), W - 1), Math.max(y, 0));
    if (hit && !el.contains(hit) && !hit.contains(el)) {
      for (let e = hit; e && e !== document.body; e = e.parentElement) {
        if (["fixed", "sticky"].includes(getComputedStyle(e).position) && !e.contains(el)) return { state: "covered", top, by: park(e), ...(ofOverlay(e) ? { overlay: true } : {}) };
      }
    }
    return { state: "shown", top };
  };
  const h1 = [...document.querySelectorAll('h1, [role=heading][aria-level="1"]')].find(here);
  // The first amount of money in the page content after the main heading: a currency sign or code next to digits.
  const money = /[$€£¥￥₮₩₹]\s?\d[\d.,]*|\d[\d.,]*\s?(?:[€₮₩]|円|төг|USD\b|EUR\b)/;
  const struck = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) if (/^(S|DEL|STRIKE)$/.test(e.tagName) || getComputedStyle(e).textDecorationLine.includes("line-through")) return true; return false; };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let price = null;
  for (let node; !price && (node = walker.nextNode()); ) {
    const el = node.parentElement, found = node.textContent.match(money);
    if (!found || !el || el.closest(`${chrome}, script, style, noscript, template`) || !here(el)) continue;
    if (h1 && !(h1.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
    // A struck-out amount is the price before a sale ("was $2,030"), not the price.
    if (struck(el)) continue;
    // How the amount is set, to compare with the page's body text (type.body in the measurements). The colour
    // is quoted as the browser gives it: whether it or a background sets the price apart is for the eye.
    const s = getComputedStyle(el);
    price = { text: found[0].trim(), where: park(el), ...place(el), size: parseFloat(s.fontSize), weight: +s.fontWeight || 400, colour: s.color };
  }
  const paints = (s) => s.backgroundImage !== "none" || !/^(rgba\(0, 0, 0, 0\)|transparent)$/.test(s.backgroundColor);
  const buttons = [...document.querySelectorAll("button, [role=button], input[type=submit], input[type=button], a[href]")]
    .filter((el) => !el.closest(chrome) && here(el) && (el.tagName !== "A" || paints(getComputedStyle(el))) && place(el).state === "shown")
    .map((el) => (el.getAttribute("aria-label") || words(el, 40) || el.value || "").trim()).filter(Boolean);
  return { h1: h1 ? { text: words(h1, 60), where: park(h1), ...place(h1) } : null, price, buttons: [...new Set(buttons)].slice(0, 20),
    ...(overlay ? { overlay: { where: park(overlay.el), share: overlay.share, dialog: overlay.dialog, consent: overlay.consent, text: overlay.text, ...(locked ? { locked: true } : {}) } } : {}) };
};
const foldNames = (fold) => {
  const u = window.__uxa, parked = window.__uxaFold || [];
  for (const e of [fold.h1, fold.price, fold.overlay]) {
    if (!e) continue;
    e.where = u.sel(parked[e.where]);
    if (e.by != null) e.by = u.sel(parked[e.by]);
  }
  return fold;
};
// What fixed layers, and sticky boxes held at an edge, cover in the window at this scroll offset. Read by
// hit-testing a grid of points, so a pinned box counts only for the part it paints; a layer with
// pointer-events: none is not seen. A row counts as covered when layers take most of its width; a sticky box
// counts only where it spans the row, since a pinned column beside the text leaves a column to read.
// `clear` is the tallest band no layer covers: the room left for reading. `late` marks a fixed layer that was not
// drawn when the page loaded, nor anything inside it.
const layerProbe = () => {
  const u = window.__uxa, W = innerWidth, H = innerHeight, ROW = 4;
  for (const a of document.getAnimations()) if (a instanceof CSSTransition) a.finish();
  const memo = new Map();
  const layerOf = (el) => {
    if (!el) return null;
    if (memo.has(el)) return memo.get(el);
    let found = null;
    for (let e = el; e && e !== document.body && e !== document.documentElement && !found; e = u.up(e)) {
      const s = getComputedStyle(e);
      if (s.position === "fixed") found = e;
      else if (s.position === "sticky") {
        const r = e.getBoundingClientRect(), held = (edge, gap) => !edge.endsWith("%") && Math.abs(gap - parseFloat(edge)) < 2;
        if (held(s.top, r.top) || held(s.bottom, H - r.bottom)) found = e;
      }
    }
    memo.set(el, found);
    return found;
  };
  const xs = [0.1, 0.3, 0.5, 0.7, 0.9].map((f) => Math.round(W * f));
  const rows = [], spans = new Map(), seen = new Set();
  for (let y = 0; y < H; y += ROW) {
    const at = xs.map((x) => layerOf(u.deepAt(x, Math.min(y + ROW / 2, H - 1)))).filter(Boolean);
    const hits = at.filter((l) => getComputedStyle(l).position === "fixed" || at.filter((h) => h === l).length >= 4);
    hits.forEach((l) => seen.add(l));
    rows.push(hits.length >= 3);
    if (hits.length < 3) continue;
    const main = hits.sort((a, b) => hits.filter((h) => h === b).length - hits.filter((h) => h === a).length)[0];
    spans.set(main, [spans.get(main)?.[0] ?? y, Math.min(y + ROW, H)]);
  }
  let clear = [0, 0];
  for (let i = 0, from = -1; i <= rows.length; i++) {
    if (i < rows.length && !rows[i]) { if (from < 0) from = i; continue; }
    if (from >= 0 && (i - from) * ROW > clear[1] - clear[0]) clear = [from * ROW, Math.min(i * ROW, H)];
    from = -1;
  }
  const first = window.__uxaAtLoad || (window.__uxaLayers ||= seen);
  const open = window.__uxaOverlay, ofOverlay = (el) => !!open && (open === el || open.contains(el) || el.contains(open));
  // shortcut: what is drawn at load is read from the document alone, so a layer inside a shadow root is never marked
  // late; read the shadow roots at load too when a page needs it.
  const late = (el) => !u.hostOf(el) && getComputedStyle(el).position === "fixed" && !first.has(el) && ![...first].some((e) => el.contains(e));
  // A band under a sixth of the screen means an overlay is in the way: such a screen is stepped by its full height.
  const band = clear[1] - clear[0] >= H / 6 ? clear : [0, H];
  // How far above this band the text that ended the last screen's band now sits: what lies between was skipped.
  const mark = window.__uxaRead;
  const skipped = mark?.el.isConnected ? Math.round(band[0] - (mark.el.getBoundingClientRect().top + mark.gap)) : null;
  return { y: Math.round(scrollY), h: H, end: Math.round(scrollY) + H >= document.documentElement.scrollHeight - 1, clear, band, skipped,
    over: [...spans].map(([el, [top, bottom]]) => ({ where: u.sel(el), top, bottom, ...(late(el) ? { late: true } : {}), ...(ofOverlay(el) ? { overlay: true } : {}) })) };
};
// Remember the text nearest the end of the band just captured, to find it again after the next scroll. Scroll
// offsets alone drift on a page whose layout moves as it scrolls (a picture that shrinks, a header that folds).
const markRead = (bandEnd) => {
  const known = new Map();
  const inLayer = (el) => {
    if (!el || el === document.body) return false;
    if (!known.has(el)) known.set(el, ["fixed", "sticky"].includes(getComputedStyle(el).position) || inLayer(el.parentElement));
    return known.get(el);
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let best = null;
  for (let node; (node = walker.nextNode()); ) {
    const el = node.parentElement;
    if (!node.textContent.trim() || !el || el.closest("script, style, noscript, template")) continue;
    const r = el.getBoundingClientRect(), far = Math.abs(r.top - bandEnd);
    if (r.width > 1 && r.height > 1 && (!best || far < best.far) && !inLayer(el)) best = { el, far, gap: bandEnd - r.top };
  }
  window.__uxaRead = best;
};
// Keyboard pass: what takes focus on each Tab press from the top of the page, whether its look changes with focus,
// whether it is drawn at all, and whether a fixed or sticky layer sits over it. Runs last: focus can open menus.
// A stop's `indicator` is settled once focus has left it, by comparing its focused look with its look afterwards:
// true, false, or null where that cannot be told (a frame draws its focus ring inside itself).
const tabProbe = () => {
  const u = window.__uxa, k = (window.__uxaKeys ||= { seen: new Set(), prev: null, waiting: [], n: 0 });
  const style = (e, pseudo) => {
    const s = getComputedStyle(e, pseudo);
    // An outline or border that is not drawn has no look: browsers still change its offset or colour on focus.
    return [s.outlineStyle === "none" ? "" : [s.outlineStyle, s.outlineWidth, s.outlineColor, s.outlineOffset],
      /[1-9]/.test(s.borderWidth) ? [s.borderColor, s.borderWidth, s.borderStyle] : "", s.boxShadow,
      s.backgroundColor, s.backgroundImage, s.color, s.textDecoration, s.opacity, s.transform, s.content].join("|");
  };
  // Focus styles sit on the control and its generated boxes, or on its wrapper (:focus-within).
  const own = (el) => [[el], [el, "::before"], [el, "::after"]].map(([e, pseudo]) => style(e, pseudo)).join("\n");
  const wrapper = (el) => (el.parentElement && el.parentElement !== document.body ? el.parentElement : null);
  // Whether focus is inside a wrapper is the browser's own answer: it sees through shadow roots, and a page
  // cannot change it with a form control named like a DOM property.
  const within = (box) => Element.prototype.matches.call(box, ":focus-within");
  let el = document.activeElement;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  // Read focus styles at their final value: a transition that is still running would hide the change.
  for (const a of document.getAnimations()) if (a instanceof CSSTransition) a.finish();
  const prev = k.prev;
  // A wrapper keeps its :focus-within look while focus moves between the controls inside it, so those controls
  // wait: each is settled by whether the wrapper's look changes once focus has left the wrapper.
  const late = [];
  k.waiting = k.waiting.filter((w) => {
    if (within(w.box)) return true;
    late.push([w.n, style(w.box) !== w.look]);
    return false;
  });
  let settled = null;
  if (prev && prev.el !== el && prev.el.tagName !== "IFRAME") {
    const box = wrapper(prev.shown);
    if (own(prev.shown) !== prev.own) settled = true;
    else if (!box) settled = false;
    else if (within(box)) k.waiting.push({ n: prev.n, box, look: prev.wrap });
    else settled = style(box) !== prev.wrap;
  }
  if (!el || el === document.body || el === document.documentElement) { k.prev = null; return { end: true, settled, late }; }
  // Some controls hold several stops while the page still sees one focused element: the parts of a date or time
  // field, the buttons of a media player, a component with a closed shadow root.
  const inner = /^(date|time|datetime-local|month|week)$/.test(el.type || "") || (/^(VIDEO|AUDIO)$/.test(el.tagName) && el.controls) || el.tagName.includes("-");
  if (prev?.el === el) return { same: true, late, frame: el.tagName === "IFRAME", inner, where: u.sel(el) };
  if (k.seen.has(el)) { k.prev = null; return { end: true, settled, late }; }
  k.seen.add(el);
  // A native input that is not painted is shown by its label; a transparent one by its wrapper.
  const shown = !u.painted(el) && el.labels?.length ? el.labels[0] : +getComputedStyle(el).opacity === 0 && el.parentElement ? el.parentElement : el;
  // Where the control is: not drawn (`why` says how), or with a fixed or sticky layer over its centre (`coveredBy`)
  // and over all four corners too (`coveredAll`: nothing of it can be seen). `ariaHidden` marks a control that is
  // drawn and sits in aria-hidden content (a carousel's next slide), so assistive technology has nothing to read
  // out for it. A slide that is faded out is not drawn. One stacked under the slide on show still reads as drawn.
  k.place = (shown, el) => {
    const r = shown.getBoundingClientRect();
    const corners = [[r.left + 1, r.top + 1], [r.right - 1, r.top + 1], [r.left + 1, r.bottom - 1], [r.right - 1, r.bottom - 1]];
    const quiet = !!el.closest('[aria-hidden="true"]');
    const faded = () => { for (let e = shown; e && e !== document.body; e = e.parentElement) if (+getComputedStyle(e).opacity === 0) return true; return false; };
    const seen = !quiet ? u.visible(shown) : u.painted(shown) && !faded();
    const why = !seen ? (r.width <= 1 || r.height <= 1 ? "no size" : r.right <= 0 || r.left >= innerWidth ? "off to the side" : "not drawn")
      : r.bottom <= 0 || r.top >= innerHeight ? "outside the window" : "";
    const layerAt = (x, y) => {
      const hit = u.deepAt(Math.min(Math.max(x, 0), innerWidth - 1), Math.min(Math.max(y, 0), innerHeight - 1));
      if (hit && !shown.contains(hit) && !hit.contains(shown)) {
        for (let e = hit; e && e !== document.body; e = u.up(e)) {
          if (["fixed", "sticky"].includes(getComputedStyle(e).position) && !e.contains(shown)) return e;
        }
      }
      return null;
    };
    const layer = why ? null : layerAt(r.left + r.width / 2, r.top + r.height / 2), open = window.__uxaOverlay;
    // `overlay`: the layer is the one that was open over the page as it loaded (fold.overlay).
    return { hidden: !!why, ...(why ? { why } : {}), ...(quiet && !why ? { ariaHidden: true } : {}), coveredBy: layer ? u.sel(layer) : "", ...(layer ? { coveredAll: corners.every(([x, y]) => layerAt(x, y)),
      ...(open && (open === layer || open.contains(layer) || layer.contains(open)) ? { overlay: true } : {}) } : {}) };
  };
  (k.all ||= []).push({ el, shown });
  k.prev = { el, shown, own: own(shown), wrap: wrapper(shown) ? style(wrapper(shown)) : "", n: k.n++ };
  // An in-page link, and whether it leads to the main content: its target is or holds main.
  const hash = el.tagName === "A" && /^#./.test(el.getAttribute("href") || "") ? el.getAttribute("href").slice(1) : "";
  const target = hash && document.getElementById((() => { try { return decodeURIComponent(hash); } catch { return hash; } })());
  const name = (u.nameOf(el) || u.text(shown, 40) || el.placeholder || "").slice(0, 40);
  // shortcut: a skip control that is a button has only its name to go by, read in English; add a language when a
  // page shows one.
  const named = /^(skip|jump)\b.*\b(content|main|nav\w*)\b/i.test(name);
  return { settled, late, skip: !!hash || named, toMain: named || !!target && (target.matches("main, [role=main]") || !!target.querySelector("main, [role=main]")),
    stop: { where: u.sel(el), name, indicator: null, ...k.place(shown, el) } };
};
const tabRecheck = () => { const k = window.__uxaKeys; return k?.prev ? k.place(k.prev.shown, k.prev.el) : null; };
// Focus stop n once more after a rest, and read where it is a second later; null where focus did not go to it.
const tabAgain = async (n) => {
  const k = window.__uxaKeys, { el, shown } = k.all[n], wait = (ms) => new Promise((r) => setTimeout(r, ms));
  await wait(600);
  el.focus();
  await wait(1000);
  return el.matches(":focus") ? k.place(shown, el) : null;
};
const keyboardPass = async (page) => {
  // Smooth scrolling off, so a focused control is where the browser puts it by the time it is measured. Set from
  // script, which a strict content-security policy allows where it would refuse an injected style sheet.
  // Then start from the top of the document, also when a field took focus as the page loaded: Tab continues from
  // the last focused element, so focus is parked on the body first.
  await page.evaluate(() => {
    for (const e of [document.documentElement, document.body]) e.style.setProperty("scroll-behavior", "auto", "important");
    scrollTo({ top: 0, behavior: "instant" });
    document.body.tabIndex = -1; document.body.focus(); document.body.removeAttribute("tabindex");
  });
  const out = { pressed: 0, stops: [], wrapped: false, stuck: null, skipLink: false }, started = Date.now();
  // The probe numbers its stops in the order they are pushed here.
  const settle = (p) => {
    for (const [n, changed] of p.late || []) if (out.stops[n]) out.stops[n].indicator = changed;
    if (p.settled != null && out.stops.length) out.stops.at(-1).indicator = p.settled;
  };
  // Presses that are settling whether focus is stuck do not stop at the limit: a trap met near it is still reported.
  for (let same = 0, looks = 0; out.pressed < tabStops || same; ) {
    await page.keyboard.press("Tab");
    out.pressed++;
    const p = await page.evaluate(tabProbe);
    settle(p);
    if (p.end) { out.wrapped = true; break; }
    // Focus inside a frame moves where this page cannot see it. Anywhere else, two presses without a move is a
    // trap, or twelve on a control that holds several stops of its own (a date field, a media player).
    if (p.same) { if (!p.frame && ++same >= (p.inner ? 12 : 2)) { out.stuck = p.where; break; } continue; }
    same = 0;
    // A skip link: an in-page link among the first three stops, or a control to the main content among the first
    // ten (after a cookie banner's buttons or a rotating notice bar).
    if (p.skip && (out.stops.length < 3 || (p.toMain && out.stops.length < 10))) out.skipLink = true;
    // A page can take a moment to settle after focus moves: a carousel brings the control into view, a pinned
    // picture shrinks once the page has scrolled. A stop that reads as hidden or covered gets a second look.
    // Looks take at most 6 s of the pass's 20 s, in quarter seconds (24). Past that a stop keeps its first reading,
    // without coveredAll.
    if (p.stop.hidden || p.stop.coveredBy) {
      const again = looks++ < 24 ? await page.waitForTimeout(250).then(() => page.evaluate(tabRecheck)).catch(() => null) : null;
      delete p.stop.coveredAll;
      if (again) { delete p.stop.why; delete p.stop.overlay; delete p.stop.ariaHidden; Object.assign(p.stop, again); }
    }
    out.stops.push(p.stop);
  }
  // The last stop still has focus: take it away to read its look without focus.
  const last = await page.evaluate(() => { document.activeElement?.blur?.(); return true; }).then(() => page.evaluate(tabProbe)).catch(() => null);
  if (last) settle(last);
  // A slider ignores focus while it is busy sliding, and the pass presses Tab faster than a slide takes: the next
  // slide's control then reads as off to the side, where a visitor who pauses sees the slide come in. Each such
  // control is focused once more after a rest. One that stays put ends its run of neighbours (a closed drawer). At
  // most five tries, and none once the pass is 12 s old, to stay inside its 20 s.
  let tries = 0, parked = -2;
  for (const [n, stop] of out.stops.entries()) {
    if (stop.why !== "off to the side" || tries === 5 || Date.now() - started > 12000) continue;
    if (parked === n - 1) { parked = n; continue; }
    tries++;
    const place = await page.evaluate(tabAgain, n).catch(() => null);
    if (place && !place.hidden) { delete stop.why; Object.assign(stop, place); } else parked = n;
  }
  return out;
};
for (const width of widths) {
  // Up to 480 px wide is a phone, up to 1024 a tablet held upright (both touch screens at 2x), wider a desktop window.
  const mobile = width <= 480, touch = width <= 1024;
  const viewport = { width, height: mobile ? 844 : touch ? 1024 : 900 };
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: touch ? 2 : 1, isMobile: touch, hasTouch: touch, ...prefers });
  await ctx.addInitScript(vitalsInit);
  // The page's own background requests run as they would for any visitor. --get-only refuses all but GET/HEAD,
  // which can break demos and widgets that fetch with POST: a failure seen only under --get-only is not a finding.
  if (process.argv.includes("--get-only")) await ctx.route("**/*", (route) => (["GET", "HEAD"].includes(route.request().method()) ? route.continue() : route.abort()));
  fs.mkdirSync(path.join(out, String(width)), { recursive: true });
  for (const [i, p] of paths.entries()) {
    const slug = slugs[i], url = new URL(p, base).href;
    const file = path.join(out, String(width), slug + ".json"), shot = path.join(out, "shots", `${slug}-${width}.png`);
    const fold = path.join(out, "shots", `${slug}-${width}-fold.png`), aria = path.join(out, String(width), slug + ".aria.yml");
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
      // --press: one click on the named control, in whichever frame holds it, then time for its layer to close or
      // for the page to reload.
      let pressed = null, leaving = false;
      if (press) {
        pressed = { control: press, done: false, why: "not on the page" };
        await page.evaluate(() => { window.__uxaBeforePress = true; }).catch(() => {});
        // The first match that is drawn: a hidden copy of the control earlier in the page is passed over. Of a text
        // selector's matches in every frame, a button that says just that goes first, then such a link, then a button that
        // holds it, then whatever has the least text: "Decline", not a link or a sentence that holds the word.
        const byText = /(^|>>)\s*text=/.test(press), part = [...press.matchAll(/(?:^|>>)\s*text=\s*(?:"([^"]*)"|'([^']*)'|(.*?))\s*(?=>>|$)/g)].at(-1);
        const said = (part?.[1] ?? part?.[2] ?? part?.[3] ?? "").replace(/[\u200b\u00ad]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
        let control = null, least = Infinity;
        for (const frame of page.frames()) {
          if (control && !byText) break;
          // A control in a frame that is not drawn still counts as drawn inside it.
          let drawn = true;
          for (let f = frame; drawn && f.parentFrame(); f = f.parentFrame()) drawn = await f.frameElement().then((e) => e.isVisible()).catch(() => false);
          // A selector that cannot be read fails in the main frame, which comes first; a later frame that fails has
          // gone away.
          const found = await frame.locator(press).all().catch((e) => String(e.message || e).split("\n")[0].slice(0, 100));
          if (typeof found === "string") { if (frame !== page.mainFrame()) continue; pressed.why = `the selector failed: ${found}`; break; }
          for (const c of found.slice(0, 20)) {
            if (!drawn || !(await c.isVisible().catch(() => false))) continue;
            const rank = !byText ? 0 : await c.evaluate((match, said) => {
              const button = match.closest("button, input, summary, [role=button], [role=menuitem]"), link = match.closest("a, [role=link]"), el = button || link || match;
              // A control built from a div shows by its pointer.
              const first = button || (!link && getComputedStyle(match).cursor === "pointer");
              const text = (el.innerText || el.value || el.textContent || "").replace(/[\u200b\u00ad]/g, "").replace(/\s+/g, " ").trim();
              if ((first || link) && text.toLowerCase() === said) return first ? -2 : -1;
              return (first ? 0 : 1e6) + text.length + (first || link ? 0 : 0.5);
            }, said).catch(() => Infinity);
            if (!control || rank < least) { control = c; least = rank; }
          }
          if (!control && found.length) pressed.why = "on the page but not drawn";
        }
        if (control) {
          // (Soft hyphens and zero-width spaces are not part of a word, here and above.)
          // Every name the control carries is read: its text, its labels, its title and the pictures inside it, on the
          // match and on the control it sits in. If one of them reads as accepting, or there is no name to read, the
          // control is not pressed.
          const names = await control.evaluate((match) => [match, match.closest("a, button, label, summary, [role=button], [role=link], [role=menuitem]") || match].flatMap((el) => {
            const labelled = (el.getAttribute("aria-labelledby") || "").split(/\s+/).map((id) => document.getElementById(id)?.textContent);
            const inside = [...el.querySelectorAll("[alt], [aria-label], [title], svg title")]
              .flatMap((e) => [e.getAttribute("alt"), e.getAttribute("aria-label"), e.getAttribute("title"), e.tagName === "title" ? e.textContent : ""]);
            return [el.innerText, el.getAttribute("aria-label"), ...labelled, ...[...(el.labels || [])].map((l) => l.innerText), el.getAttribute("title"), el.getAttribute("alt"), el.matches("input[type=button], input[type=submit], input[type=reset]") ? el.value : "", ...inside, el.textContent]
              .map((t) => String(t || "").replace(/[\u200b\u00ad]/g, "").replace(/\s+/g, " ").trim()).filter(Boolean);
          })).catch(() => []);
          const yes = names.find(accepts);
          if (yes || !names.length) {
            pressed = { control: press, done: false, why: yes ? `“${yes.slice(0, 60)}” reads as accepting: not pressed` : "the control has no name to check: not pressed" };
            console.error(`--press: ${pressed.why}`);
          } else {
            // A press can reload the page or lead to another one, at once or after the choice has been sent: a
            // request that replaces the document is noted from the press on. A change of the address alone is not one.
            // (frame() throws for a frame that is not there yet.)
            page.on("request", (r) => { try { if (r.isNavigationRequest() && r.frame() === page.mainFrame()) leaving = true; } catch {} });
            const failed = await control.click({ timeout: 5000 }).then(() => "", (e) => String(e.message || e).split("\n")[0].slice(0, 100));
            pressed = failed ? { control: press, done: false, why: failed } : { control: press, done: true };
          }
        }
        if (pressed.done) {
          // Three seconds for the layer to close, or for such a request to start. If one did, wait for its
          // document. A new document is put on record (`reloaded`), since the status and the load figures were
          // read before the press.
          await page.waitForTimeout(3000);
          if (leaving) await page.waitForFunction(() => window.__uxaBeforePress !== true, null, { timeout: 15000 }).catch(() => {});
          await page.waitForLoadState("load", { timeout: 15000 }).catch(() => {});
          if (!(await page.evaluate(() => window.__uxaBeforePress === true).catch(() => false))) pressed.reloaded = true;
          // The document that is measured from here on: see the check after the first screen is named.
          await page.evaluate(() => { window.__uxaMeasured = true; }).catch(() => {});
        }
      }
      // The first screen as a visitor gets it, before scrolling loads the rest.
      await page.screenshot({ path: fold, timeout: 15000 }).catch(() => {});
      const firstScreen = await page.evaluate(foldProbe).catch(() => null);
      // Lazy pictures: load them all (in this tab only) so measurements and full-page shots are complete. The cap
      // of 20 screens stops pages that keep growing as you scroll.
      await page.evaluate(async () => {
        for (let y = 0; y < Math.min(document.documentElement.scrollHeight, 20 * innerHeight); y += innerHeight / 2) { scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 120)); }
        scrollTo({ top: 0, behavior: "instant" });
        document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
        await Promise.race([Promise.all([...document.images].map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 5000))]);
      });
      await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
      await page.waitForTimeout(800);
      const data = await page.evaluate(`(${collect})()`);
      Object.assign(data.meta, { status: res.status(), requestedUrl: url, viewport, browser: "Chromium", mobileEmulation: touch, ...prefers,
        loadMs, consoleErrors: [...errors], ...vitals });
      if (pressed) data.meta.pressed = pressed; // done: false with `why`: not on the page (the layer did not open again), or the click failed
      // A page whose own scroll goes nowhere may scroll inside a box (an app shell): name the largest such box.
      const scroller = data.meta.pageHeight > data.meta.height + 1 ? null : await page.evaluate(() => {
        const box = [document.body, ...document.body.querySelectorAll("*")].filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowY) &&
          e.scrollHeight > e.clientHeight + innerHeight / 2 && e.clientWidth * e.clientHeight > (innerWidth * innerHeight) / 2).sort((a, b) => b.scrollHeight - a.scrollHeight)[0];
        return box ? window.__uxa.sel(box) : null;
      }).catch(() => null);
      if (scroller) data.meta.scroller = scroller;
      data.keyboard = null; // null = no pass (skipped, failed or timed out), which is not a page without tab stops
      data.fold = firstScreen && await page.evaluate(foldNames, firstScreen).catch(() => null);
      // A reload that comes after the wait that follows a press leaves the first screen and the measurements on
      // two documents: that capture is not kept.
      if (pressed?.done && !(await page.evaluate(() => window.__uxaMeasured === true).catch(() => false)))
        throw new Error("the page reloaded while it was measured, after the wait that follows the press");
      // A layer is over the page after the press: the click may have missed it, or closed another one.
      if (pressed?.done && data.fold?.overlay) {
        pressed.stillOpen = data.fold.overlay.where;
        console.error(`--press: ${pressed.stillOpen} is still open over the page after the press`);
      }
      await page.screenshot({ path: shot, fullPage: true, timeout: 30000 }).catch(() => page.screenshot({ path: shot, timeout: 30000 }).catch(() => {}));
      // The same page one screen per file: a tall full-page picture is scaled down too far to read when opened whole.
      // Each screen starts where the band that fixed layers left clear ended on the one before, so text that
      // passes under a pinned bar or picture can be read in one of them.
      // layers.screens holds each file's scroll offset, clear band and layers; meta.screens the offsets alone.
      const screens = [];
      const lookAt = async (y) => {
        await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
        await page.waitForTimeout(250);
        // The collector's helpers live on the page: once they are gone it has reloaded, and the screens end.
        if (!(await page.evaluate(() => !!window.__uxa))) throw new Error("the page reloaded while it was scrolled");
        return page.evaluate(layerProbe);
      };
      // A page that reloads or stops answering while it is scrolled ends the screens there: the measurements
      // taken so far are kept, and `screensError` says why the screen files stop.
      try {
      for (let at = 0, readTo = 0; data.meta.pageHeight > data.meta.height + 1 && screens.length < 24; ) {
        let s = await lookAt(at);
        // Text between the end of the last band and the start of this one would be skipped: a header left, a
        // picture got pinned, or the layout moved as the page scrolled. Step back once by that much.
        const skipped = s.skipped ?? s.y + s.band[0] - readTo;
        if (screens.length && skipped > 1 && s.y - skipped > screens.at(-1).y) s = await lookAt(s.y - skipped);
        if (screens.length && s.y <= screens.at(-1).y) break; // the page stopped scrolling
        await page.screenshot({ path: path.join(out, "shots", `${slug}-${width}-s${String(screens.length + 1).padStart(2, "0")}.png`), timeout: 15000 }).catch(() => {});
        screens.push(s);
        if (s.end) break;
        await page.evaluate(markRead, s.band[1]);
        readTo = s.y + s.band[1];
        at = readTo - s.band[0];
      }
      } catch (e) { data.meta.screensError = String(e.message || e).split("\n")[0].slice(0, 120); }
      data.meta.screens = screens.map((s) => s.y);
      const tight = screens.map((s) => ({ y: s.y, px: s.clear[1] - s.clear[0], share: +((s.clear[1] - s.clear[0]) / s.h).toFixed(2) })).sort((a, b) => a.px - b.px)[0];
      // complete: false means the screen files stop before the end of the page: the cap of 24 was reached, the page
      // stopped scrolling, or it failed (meta.screensError).
      data.layers = screens.length ? { screens: screens.map(({ y, clear, over }) => ({ y, clear, over })), tightest: tight, complete: screens.at(-1).end } : null;
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" })).catch(() => {});
      fs.writeFileSync(file, JSON.stringify(data, null, 1));
      await page.locator("body").ariaSnapshot({ timeout: 10000 }).then((tree) => fs.writeFileSync(aria, tree)).catch(() => {});
      if (tabStops > 0) {
        // The measurements are on disk already, so a page that hangs on a key press loses only this pass.
        // The pass counts only if it ended without an error and the page is still the one that was measured. A
        // reload leaves a fresh document without the collector's helpers; no answer within 3 s (a hung or closed
        // page) counts the same. keyboardError says which it was, with the error the pass threw, if any.
        const same = () => Promise.race([page.evaluate(() => !!window.__uxa), new Promise((r) => setTimeout(r, 3000, false).unref())]).catch(() => false);
        const ready = await same();
        const pass = ready ? await Promise.race([keyboardPass(page), new Promise((r) => setTimeout(r, 20000, null).unref())])
          .catch((e) => ({ error: String(e.message || e).split("\n")[0].slice(0, 120) })) : null;
        const gone = !(await same());
        data.keyboard = pass && !pass.error && !gone ? pass : null;
        // ready  pass    gone   reason
        // no     -       any    the page reloaded or stopped answering (no Tab was pressed)
        // yes    any     yes    the page reloaded or stopped answering, with the pass's error if it threw
        // yes    threw   no     the pass failed: <error>
        // yes    none    no     the pass ran past 20 s
        if (!data.keyboard) data.meta.keyboardError = !ready || gone ? `the page reloaded or stopped answering${pass?.error ? ` (${pass.error})` : ""}` : pass?.error ? `the pass failed: ${pass.error}` : "the pass ran past 20 s";
        fs.writeFileSync(file, JSON.stringify(data, null, 1));
      }
      const m = data.meta;
      console.log(`${width} ${p} status=${m.status} sizes=${data.type.sizes.length} textColours=${data.colour.text.length} surfaces=${data.colour.surfaces.length} radii=${data.shape.radii.length} buttons=${data.shape.controlLooks.length} lowContrast=${data.colour.lowContrastTotal} unresolvedContrast=${data.colour.unknownContrast} smallTargets=${data.targets.smallTotal} h1=${data.headings.h1}${m.notFound ? ` notFound="${m.notFound}"` : ""} sideways=${m.sideways} lcp=${m.lcpMs}ms cls=${m.cls} tokens=${data.tokens.total} clearBand=${data.layers ? `${Math.round(data.layers.tightest.share * 100)}%` : "-"} tabStops=${data.keyboard?.stops.length ?? "-"}`);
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
