// Draft measured findings from collect.js output, and render report.md from findings.json.
// Mechanical only: counts, sizes, contrast, tap targets, headings, labels. Judgement findings (ids J01...)
// are added to findings.json by Claude when the skill runs, then `npm run report -- <run dir>` re-renders.
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./lib.mjs";

const rulesSource = JSON.parse(fs.readFileSync(path.join(ROOT, "skill/data/rules.json"), "utf8"));
const RULES = new Map(rulesSource.map((r) => [r.id.split(".").slice(1).join("."), r]));
const YARDSTICK = "https://designsystem.digital.gov/components/typography/"; // method.md section 2 sources
const OTHER = {
  "wcag-1.3.5": ["Identify input purpose", "https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html"],
  "wcag-1.4.3": ["Contrast (Minimum)", "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"],
  "mobile.tap-target-size": ["Target size and spacing", "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"],
  "performance.fast-first-view": ["Web Vitals", "https://web.dev/articles/vitals"],
  "wcag-3.1.1": ["Language of page", "https://www.w3.org/WAI/WCAG22/quickref/#language-of-page"],
  "wcag-2.4.11": ["Focus Not Obscured (Minimum)", "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html"],
  "system.text-colours": ["Few text colours", "https://ux-audit.com/ui-audit/"],
  "system.radii": ["Three corner radii", "https://ux-audit.com/ui-audit/"],
  "system.button-looks": ["Three button looks", "https://ux-audit.com/ui-audit/"],
  "system.line-height": ["Body line height 1.4 to 1.6", YARDSTICK],
};
// Sources are listed alphabetically; take the one whose address shares most words with the rule id.
const bestSource = (id, sources) => {
  const words = id.toLowerCase().split(/[.-]/).filter((w) => w.length > 3);
  const hits = (u) => words.filter((w) => u.toLowerCase().includes(w.slice(0, 6))).length;
  return sources.reduce((best, u) => (hits(u) > hits(best) ? u : best), sources[0]);
};
// Where the word match picks the wrong page: "text" and "contrast" both match non-text-contrast.html.
const SOURCE = { "accessibility.text-contrast-sufficient": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" };
const n = (count, word) => `${count} ${count === 1 ? word : word + "s"}`;
export const ruleInfo = (id) => {
  const o = OTHER[id];
  if (o) return { title: o[0], source: o[1] };
  const r = RULES.get(id);
  if (r) return { title: r.title.en, source: SOURCE[id] || bestSource(id, r.sources) };
  if (/^wcag-/.test(id)) return { title: `WCAG 2.2 ${id.slice(5)}`, source: "https://www.w3.org/WAI/WCAG22/quickref/" };
  return { title: id, source: "" };
};

const list = (examples, limit = 3, total = examples.length) => {
  const shown = examples.slice(0, limit);
  const remaining = total - shown.length;
  return shown.length && remaining > 0 ? `${shown.join("; ")}; and ${remaining} more` : shown.join("; ");
};
const widthOf = (measurement) => measurement.meta.width;
const findWidest = (d) => Object.values(d).at(-1);
const findNarrowest = (d) => Object.values(d).find((m) => (m.meta.viewport?.width ?? widthOf(m)) <= 480);
const px = (v) => parseFloat(v);
// The layer open over the page on a first visit (a consent banner, a region or newsletter dialog), where the
// collector found one. What it hides is reported once, with it, and left out of the other layer and keyboard
// candidates. A page that cannot scroll while it is open, although it has content below the window, is locked:
// focus that leaves the window stays there.
const overlayOf = (m) => m?.fold?.overlay;
const locked = (m) => !!overlayOf(m)?.locked && !m.meta.scroller;
// The capture where a keyboard problem shows most, with the tab stops that have it.
// A stop in aria-hidden content: `ariaHidden`, or `why: "aria-hidden"` in a capture from before that flag.
const quiet = (s) => s.ariaHidden || s.why === "aria-hidden";
const keyStops = (d, has) => Object.values(d).map((m) => ({ m, hit: (m.keyboard?.stops || []).filter((s) => has(s, m)) }))
  .sort((a, b) => b.hit.length - a.hit.length)[0] ?? {};
const stopName = (s) => `${s.where} “${s.name}”`;
// The capture where a count is highest, when it is above zero at any width.
const most = (d, count) => Object.values(d).filter((m) => count(m) > 0).sort((a, b) => count(b) - count(a))[0];

// Each check takes available measurements keyed by numeric viewport width and returns a candidate or no signal.
// shortcut: buy wording in English, Japanese and Mongolian only; add a language when a site in it is audited.
const buys = /\b(add to (my |your )?(bag|cart|basket)|buy|order now|book now|purchase|checkout)\b|カート|購入|予約する|сагс|захиал|худалдан ав/i;
// The capture and screen where fixed and pinned layers leave the least room, when that is 70% of the screen
// height or less: as sensitive as fixed-bars. With a first-visit overlay open, the band is read on the screens
// the overlay is not on.
const tightBand = (d) => {
  const band = (m) => {
    if (!overlayOf(m)) return m.layers.tightest;
    const s = m.layers.screens.filter((s) => !s.over.some((o) => o.overlay)).map((s) => ({ y: s.y, px: s.clear[1] - s.clear[0] })).sort((a, b) => a.px - b.px)[0];
    return s && { ...s, share: +(s.px / m.meta.height).toFixed(2) };
  };
  const { m, t } = Object.values(d).filter((x) => x.layers?.tightest).map((m) => ({ m, t: band(m) })).filter((x) => x.t).sort((a, b) => a.t.share - b.t.share)[0] ?? {};
  return t && t.share <= 0.7 ? { m, t, at: m.layers.screens.findIndex((s) => s.y === t.y) } : null;
};
const CHECKS = [
  ["contrast", (d) => {
    const measurements = Object.values(d).filter((m) => m.colour?.lowContrast?.length);
    const m = measurements.sort((a, b) => b.colour.lowContrastTotal - a.colour.lowContrastTotal)[0];
    if (!m) return null;
    const { lowContrast: samples, lowContrastTotal: total } = m.colour;
    const f = samples[0];
    const legacy = m.colour.unknownContrast === undefined;
    const rounded = Number(f.ratio.toFixed(2));
    const reading = rounded < f.need ? `${rounded}:1` : `just under ${f.need}:1`;
    return { severity: "medium", category: "Contrast", rule: "accessibility.text-contrast-sufficient",
      title: `${n(total, "text element")} below its contrast threshold at ${widthOf(m)} CSS px. The lowest measured ratio is ${reading} for “${f.text}” (required ${f.need}:1).`,
      where: list(samples.map((x) => x.where), 3, total), evidence: `colour.lowContrast at ${widthOf(m)} CSS px${legacy ? " (older collector, recheck the rendered background)" : ""}`,
      fix: "Confirm the effective foreground and background, then adjust either colour until the pair reaches the required ratio." };
  }],
  ["tap-targets", (d) => {
    // The touch capture (phone or tablet) with the most small targets.
    const m = most(d, (x) => x.targets?.smallTotal), t = m?.targets;
    if (!t?.smallTotal) return null;
    return { severity: "medium", category: "Tap targets", rule: "mobile.tap-target-size",
      title: `${n(t.smallTotal, "target")} below the 44 × 44 CSS px yardstick at ${widthOf(m)} CSS px. ${t.belowAATotal} have a dimension below 24 CSS px.` +
        // An older capture has no spacing test.
        (t.spacingFailTotal == null ? "" : ` ${t.spacingFailTotal} of them sit too close to another target for the spacing exception of WCAG 2.5.8.`),
      where: list(t.small.map((x) => `${x.where} “${x.label}” ${x.w}×${x.h}`), 3, t.smallTotal), evidence: `targets.small at ${widthOf(m)} CSS px`,
      fix: "Check actual hit areas, spacing and applicable exceptions. Enlarge or separate controls that are difficult to activate." };
  }],
  ["sideways", (d) => {
    const m = Object.values(d).find((x) => x.meta.sideways)?.meta;
    if (!m) return null;
    return { severity: "medium", category: "Layout", rule: "performance.no-overlap-at-any-width",
      title: `Document width is ${m.scrollWidth} CSS px in a ${m.width} CSS px layout viewport.`,
      where: m.url, evidence: `meta.scrollWidth at ${m.width} CSS px`, fix: "Check which content requires sideways scrolling. Let unintended overflow wrap or shrink and keep necessary two-dimensional content in its own scroll region." };
  }],
  ["headings", (d) => {
    const h = findWidest(d)?.headings;
    if (!h || (h.h1 === 1 && !h.skips.length)) return null;
    const bits = [h.h1 !== 1 && `${h.h1} main headings (h1)`, h.skips.length && `${h.skips.length} skipped levels (${list(h.skips, 2)})`].filter(Boolean);
    return { severity: h.h1 === 0 ? "medium" : "low", category: "Headings", rule: "accessibility.page-titles-and-heading-order",
      title: `${bits.join(", ")}. Review whether the outline reflects the visible structure.`,
      where: "h1-h6", evidence: "headings.h1, headings.skips", fix: h.h1 === 0 ? "Mark the page's main title as h1." : h.h1 > 1 ? "Check that each h1 titles the page or a distinct section. One h1 per page is a convention, not a requirement." : "Use the next heading level down instead of jumping levels." };
  }],
  ["form-labels", (d) => {
    const m = findWidest(d);
    const un = (m?.forms || []).flatMap((f) => f.unlabelled);
    if (!un.length) return null;
    const ph = un.filter((u) => u.includes("placeholder only"));
    return { severity: "medium", category: "Forms", rule: ph.length ? "forms.label-stays-visible" : "accessibility.controls-and-fields-have-names",
      title: `${n(un.length, "field")} without a label detected by the scan${ph.length ? `, ${ph.length} of them with only placeholder text that disappears on typing` : ""}. Check visible labels and accessible names.`,
      where: list(un), evidence: `forms[].unlabelled at ${widthOf(m)} CSS px`, fix: "Add a visible <label for> above each field; keep the placeholder only as an example." };
  }],
  ["field-font", (d) => {
    const m = findNarrowest(d);
    const small = (m?.forms || []).flatMap((f) => f.under16px);
    if (!small.length) return null;
    return { severity: "medium", category: "Forms", rule: "content.readable-font-size",
      title: `${n(small.length, "field")} with text under 16 px at ${widthOf(m)} CSS px. Check readability and focus zoom on the target devices.`,
      where: list(small), evidence: `forms[].under16px at ${widthOf(m)} CSS px`, fix: "Set input, select and textarea font-size to 16 px on phones." };
  }],
  ["autocomplete", (d) => {
    const rows = (findWidest(d)?.forms || []).flatMap((f) => f.rows).filter((r) => !r.autocomplete && (["email", "tel"].includes(r.type) || /name|mail|phone|tel|address|zip|postal|city/i.test(r.name)));
    if (!rows.length) return null;
    return { severity: "low", category: "Forms", rule: "accessibility.fields-declare-their-purpose",
      title: `${n(rows.length, "possible personal-information field")} without an explicit autocomplete token.`,
      where: list(rows.map((r) => r.name || r.where)), evidence: "forms[].rows autocomplete", fix: 'Confirm each field’s purpose and set the corresponding autocomplete token when applicable.' };
  }],
  ["img-alt", (d) => {
    const i = findWidest(d)?.images;
    const total = i?.noAltTotal ?? i?.noAlt.length;
    if (!total) return null;
    return { severity: "medium", category: "Pictures", rule: "accessibility.meaningful-images-have-text",
      title: `${total} of ${i.total} pictures have no alt attribute. Review their purpose and accessible alternatives.`,
      where: list(i.noAlt, 3, total), evidence: `images.noAlt at ${widthOf(findWidest(d))} CSS px`, fix: 'Describe meaningful pictures in alt; give decorative ones alt="".' };
  }],
  ["unnamed-controls", (d) => {
    const u = findWidest(d)?.names?.unnamed || [], total = findWidest(d)?.names?.unnamedTotal ?? u.length;
    if (!total) return null;
    return { severity: "medium", category: "Names", rule: "accessibility.controls-and-fields-have-names",
      title: `${n(total, "control")} with no name detected by the scan.`,
      where: list(u.map((x) => x.where), 3, total), evidence: `names.unnamed at ${widthOf(findWidest(d))} CSS px`, fix: "Verify the computed accessible name. Where missing, provide visible text or a name that describes the control." };
  }],
  ["vague-links", (d) => {
    const v = findWidest(d)?.names?.vagueLinks || [], total = findWidest(d)?.names?.vagueLinksTotal ?? v.length;
    if (!total) return null;
    return { severity: "medium", category: "Links", rule: "accessibility.link-text-names-destination",
      title: `${n(total, "link")} saying only "${v[0].text}" or similar. Check whether their surrounding context identifies the destination.`,
      where: list(v.map((x) => `${x.where} → ${x.href}`), 3, total), evidence: "names.vagueLinks", fix: 'Name the destination: "Read the delivery terms", not "Read more".' };
  }],
  ["focus-indicator", (d) => {
    const { m, hit } = keyStops(d, (s) => !s.hidden && s.indicator === false);
    return hit?.length > 0 && { severity: "medium", category: "Keyboard", rule: "accessibility.keyboard-works-with-visible-focus",
      title: `${n(hit.length, "tab stop")} of ${m.keyboard.stops.length} showed no style change on focus at ${widthOf(m)} CSS px.`,
      where: list(hit.map(stopName)), evidence: `keyboard.stops at ${widthOf(m)} CSS px`,
      fix: "Tab to each control and look for a focus indicator. Where there is none, add a :focus-visible style that contrasts with its surroundings." };
  }],
  ["focus-hidden", (d) => {
    const { m, hit } = keyStops(d, (s, m) => s.hidden && s.why !== "aria-hidden" && !(locked(m) && s.why === "outside the window"));
    return hit?.length > 0 && { severity: "medium", category: "Keyboard", rule: "accessibility.keyboard-works-with-visible-focus",
      title: `${n(hit.length, "tab stop")} of ${m.keyboard.stops.length} landed on a control that is not drawn at ${widthOf(m)} CSS px.`,
      where: list(hit.map((s) => stopName(s) + (s.why ? ` (${s.why})` : ""))), evidence: `keyboard.stops at ${widthOf(m)} CSS px`,
      fix: "Check whether focus enters a closed menu, drawer or carousel slide. Take hidden controls out of the tab order (hidden, inert or display: none) until they are shown." };
  }],
  ["focus-unannounced", (d) => {
    const { m, hit } = keyStops(d, quiet);
    return hit?.length > 0 && { severity: "medium", category: "Keyboard", rule: "accessibility.controls-and-fields-have-names",
      title: `${n(hit.length, "tab stop")} of ${m.keyboard.stops.length} landed on a control inside aria-hidden content at ${widthOf(m)} CSS px: assistive software has nothing to read out for it.`,
      where: list(hit.map(stopName)), evidence: `keyboard.stops at ${widthOf(m)} CSS px`,
      fix: "Take aria-hidden off content that can take focus, or make that content inert while it is hidden, so focus and the accessibility tree agree." };
  }],
  ["focus-obscured", (d) => {
    const { m, hit } = keyStops(d, (s) => s.coveredBy && !s.overlay);
    const all = hit?.filter((s) => s.coveredAll).length;
    return hit?.length > 0 && { severity: "medium", category: "Keyboard", rule: "wcag-2.4.11",
      title: `${n(hit.length, "tab stop")} of ${m.keyboard.stops.length} had a fixed or sticky layer over its centre when focused at ${widthOf(m)} CSS px.${all ? ` ${all} of them had the layer over every corner too, so nothing of the control showed.` : ""}`,
      where: list(hit.map((s) => `${stopName(s)} under ${s.coveredBy}`)), evidence: `keyboard.stops at ${widthOf(m)} CSS px`,
      fix: "Tab to the control and check how much of it the layer hides. Add scroll-padding for the bar's height, or move or dismiss the layer." };
  }],
  ["keyboard-trap", (d) => {
    const m = Object.values(d).find((x) => x.keyboard?.stuck);
    return m && { severity: "high", category: "Keyboard", rule: "accessibility.no-keyboard-trap",
      title: `Focus stopped moving after ${n(m.keyboard.stops.length, "tab stop")} at ${widthOf(m)} CSS px.`,
      where: m.keyboard.stuck, evidence: `keyboard.stuck at ${widthOf(m)} CSS px`,
      fix: "Tab into the component and check that Tab, Shift+Tab or a documented key leaves it." };
  }],
  ["zoom-blocked", (d) => {
    const m = Object.values(d).map((x) => x.meta).find((x) => /user-scalable\s*=\s*(no|0)/i.test(x.viewportMeta) ||
      parseFloat(x.viewportMeta?.match(/maximum-scale\s*=\s*([\d.]+)/i)?.[1]) < 2);
    return m && { severity: "medium", category: "Accessibility", rule: "accessibility.works-when-zoomed",
      title: `The viewport meta tag limits zoom (${m.viewportMeta}).`,
      where: 'meta[name="viewport"]', evidence: "meta.viewportMeta", fix: "Remove user-scalable=no and any maximum-scale below 2, then check pinch zoom on a phone." };
  }],
  ["page-title", (d) => {
    const m = findWidest(d)?.meta;
    return m?.title === "" && { severity: "medium", category: "Accessibility", rule: "accessibility.page-titles-and-heading-order",
      title: "The page has no title, so its tab, bookmark and history entry show only the address.",
      where: "head > title", evidence: "meta.title", fix: "Add a <title> that names the page first and the site second." };
  }],
  ["type-sizes", (d) => {
    const t = findWidest(d);
    if (!t) return null;
    const limit = 6, n = t.type.sizes.length;
    if (n <= limit) return null;
    return { severity: "low", category: "Type", rule: "visual.few-type-styles",
      title: `${n} font sizes on the page (${list(t.type.sizes.map((s) => s.value), 8)}). The default review threshold is ${limit}.`,
      where: t.meta.url, evidence: `type.sizes at ${widthOf(findWidest(d))} CSS px`, fix: "Compare equivalent text roles against the documented scale and consolidate unintended variants." };
  }],
  ["tiny-text", (d) => {
    const m = findNarrowest(d);
    const tiny = (m?.type.sizes || []).filter((s) => px(s.value) < 12);
    if (!tiny.length) return null;
    return { severity: "medium", category: "Type", rule: "content.readable-font-size",
      title: `${n(tiny.reduce((a, s) => a + s.n, 0), "text element")} under 12 CSS px at ${widthOf(m)} CSS px (${list(tiny.map((s) => s.value))}). Check whether essential text is legible.`,
      where: list(tiny.map((s) => (s.example ? `${s.value} ${s.example}` : s.value))) || m.meta.url, evidence: `type.sizes at ${widthOf(m)} CSS px`, fix: "Raise the smallest text to 12 px or more; body text to 16 px." };
  }],
  ["font-weights", (d) => {
    const w = findWidest(d)?.type.weights || [];
    return w.length > 3 && { severity: "low", category: "Type", rule: "visual.few-type-styles",
      title: `${w.length} font weights (${list(w.map((x) => x.value), 6)}). The default yardstick is 2 to 3.`,
      where: findWidest(d).meta.url, evidence: `type.weights at ${widthOf(findWidest(d))} CSS px`, fix: "Keep regular, one strong weight, and at most one more." };
  }],
  ["typefaces", (d) => {
    const f = findWidest(d)?.type.families || [];
    return f.length > 2 && { severity: "low", category: "Type", rule: "visual.few-type-styles",
      title: `${f.length} typefaces (${list(f.map((x) => x.value), 5)}). The default yardstick is 1, at most 2.`,
      where: findWidest(d).meta.url, evidence: `type.families at ${widthOf(findWidest(d))} CSS px`, fix: "Use one family for text and at most one for headings." };
  }],
  ["text-colours", (d) => {
    const c = findWidest(d)?.colour.text || [];
    return c.length > 5 && { severity: "low", category: "Colour", rule: "system.text-colours",
      title: `${c.length} text colours (${list(c.map((x) => x.value), 6)}). The default yardstick is 3 plus white on dark.`,
      where: findWidest(d).meta.url, evidence: `colour.text at ${widthOf(findWidest(d))} CSS px`, fix: "Merge near-identical greys into primary, secondary and muted text colours." };
  }],
  ["radii", (d) => {
    const t = findWidest(d);
    const r = t?.shape.radii || [];
    const limit = 3;
    return r.length > limit && { severity: "low", category: "Shape", rule: "system.radii",
      title: `${r.length} corner radii (${list(r.map((x) => x.value), 6)}). The default review threshold is ${limit}.`,
      where: t.meta.url, evidence: `shape.radii at ${widthOf(findWidest(d))} CSS px`, fix: "Compare the radii of equivalent components with their documented variants." };
  }],
  ["button-looks", (d) => {
    const b = findWidest(d)?.shape.controlLooks || [];
    return b.length > 3 && { severity: "low", category: "Buttons", rule: "system.button-looks",
      title: `${b.length} different button looks on one page. The default yardstick is 3 (main, secondary, text).`,
      where: list(b.map((x) => `${x.example} (${x.value})`), 4), evidence: `shape.controlLooks at ${widthOf(findWidest(d))} CSS px`, fix: "Compare buttons that have the same role, size and state, then consolidate unintended variants." };
  }],
  ["first-visit-overlay", (d) => {
    const m = Object.values(d).filter(overlayOf).sort((a, b) => b.fold.overlay.share - a.fold.overlay.share)[0];
    if (!m) return null;
    const o = m.fold.overlay, stops = (m.keyboard?.stops || []).filter((s) => s.overlay).length;
    const away = locked(m) ? (m.keyboard?.stops || []).filter((s) => s.why === "outside the window").length : 0;
    const behind = [m.fold.h1?.overlay && `the main heading “${m.fold.h1.text}”`, stops && `${n(stops, "focused control")} of ${m.keyboard.stops.length}`].filter(Boolean);
    return { severity: "medium", category: o.consent ? "Consent" : "Pop-ups", rule: o.consent ? "trust.consent-banner-lets-visitors-refuse" : "home.no-popup-on-load",
      title: `${o.consent ? "A consent layer" : "A layer"} covers ${Math.round(o.share * 100)}% of the first screen at ${widthOf(m)} CSS px as the page loads${o.text ? `: “${o.text}”` : ""}.`
        + (behind.length ? ` Behind it: ${behind.join(" and ")}.` : "")
        + (locked(m) ? ` The page does not scroll while it is open${away ? `, and Tab moved focus to ${n(away, "control")} outside the window` : ""}.` : ""),
      where: o.where, evidence: `fold.overlay at ${widthOf(m)} CSS px; the -fold.png file`,
      fix: o.consent ? "Read the banner without choosing: check that it offers reject beside accept, and that it keeps off the main heading and the focused control at each width."
        : "Check what it is and whether the visitor asked for it. A message nobody asked for belongs in the page; a choice the site needs (country, age) should be small and easy to close." };
  }],
  ["fixed-bars", (d) => {
    const m = findNarrowest(d);
    // A capture with `layers` measured what the layers cover on every screen: reading-band reports that instead.
    const f = m?.layers || overlayOf(m) ? null : (m?.fixed || []).filter((x) => x.pointerEvents !== "none").sort((a, b) => b.share - a.share)[0];
    return f?.share >= 0.3 && { severity: "medium", category: "Mobile", rule: "mobile.fixed-bars-leave-room",
      title: `A fixed or sticky layer’s box occupies ${Math.round(f.share * 100)}% of the ${widthOf(m)} CSS px viewport.`,
      where: f.where, evidence: `fixed at ${widthOf(m)} CSS px`, fix: "Reproduce with the layer open. Check whether it hides essential content, the primary action or keyboard focus before changing it." };
  }],
  ["reading-band", (d) => {
    const tight = tightBand(d);
    if (!tight) return null;
    const { m, t, at } = tight;
    return { severity: "medium", category: "Layout", rule: "mobile.fixed-bars-leave-room",
      title: `Fixed and pinned layers leave a clear band of ${t.px} CSS px, ${Math.round(t.share * 100)}% of the screen height, at ${widthOf(m)} CSS px (scroll offset ${t.y}).`,
      where: list(m.layers.screens[at].over.map((o) => `${o.where} over ${o.top} to ${o.bottom} px${o.late ? ", shown only after scrolling" : ""}`), 4),
      evidence: `layers.screens[${at}] at ${widthOf(m)} CSS px; screen file -s${String(at + 1).padStart(2, "0")}.png`,
      fix: "Scroll the page and note what each layer hides on the way. Let a pinned picture scroll away, shrink the bars, and keep promotions that show on scroll out of the reading area or easy to close." };
  }],
  ["floating-layer", (d) => {
    // A fixed layer that was not there at load and reaches neither edge of the screen floats over the page: a
    // promotion card, a chat invitation. It counts when it is on more than one screen, and when reading-band
    // does not name it already.
    // shortcut: rows only, so a layer under a tenth of the screen high (a round chat button in a corner) is left
    // to the eye; measure the layer's width when those need a count.
    const floats = (m) => {
      const H = m.meta.height, by = new Map();
      for (const s of m.layers?.screens || []) for (const o of s.over) {
        if (o.late && !o.overlay && o.top > 0 && o.bottom < H && o.bottom - o.top >= H / 10) by.set(o.where, [...(by.get(o.where) || []), { px: o.bottom - o.top, y: s.y }]);
      }
      return [...by].map(([where, on]) => ({ m, where, on })).filter((x) => x.on.length > 1);
    };
    // Named by reading-band as a layer that shows after scrolling, at any width: that is the same finding. A
    // layer that is pinned from load at one width and floats in later at another is two.
    const tight = tightBand(d), named = (x) => !!tight && tight.m.layers.screens[tight.at].over.some((o) => o.where === x.where && o.late);
    // A phone by the window the capture was made in: a page without a viewport tag is laid out wider.
    const hit = Object.values(d).filter((m) => (m.meta.viewport?.width ?? widthOf(m)) <= 480).flatMap(floats).filter((x) => !named(x)).sort((a, b) => b.on.length - a.on.length)[0];
    if (!hit) return null;
    const { m, where, on } = hit, tall = Math.max(...on.map((o) => o.px)), at = m.layers.screens.findIndex((s) => s.y === on[0].y);
    return { severity: "medium", category: "Mobile", rule: "mobile.floating-chat-covers-content",
      title: `A layer that shows only after scrolling floats over ${tall} CSS px of the screen height (${Math.round((tall / m.meta.height) * 100)}%) on ${on.length} of ${n(m.layers.screens.length, "screen")} at ${widthOf(m)} CSS px.`,
      where, evidence: `layers.screens[${at}] at ${widthOf(m)} CSS px; screen file -s${String(at + 1).padStart(2, "0")}.png`,
      fix: "Open the screen files it is on: note the links, buttons and text under it, and whether it can be closed. On phones put a promotion or a chat invitation in the page, or keep what floats small, closable and clear of controls." };
  }],
  ["first-screen", (d) => {
    const m = Object.values(d).filter((x) => x.fold?.h1?.state === "covered" && !x.fold.h1.overlay).sort((a, b) => widthOf(a) - widthOf(b))[0];
    const h = m?.fold.h1;
    return h && { severity: "medium", category: "Layout", rule: "mobile.fixed-bars-leave-room",
      title: `On the first screen the main heading “${h.text}” is behind a fixed or pinned layer at ${widthOf(m)} CSS px.`,
      where: `${h.where} under ${h.by}`, evidence: `fold.h1 at ${widthOf(m)} CSS px; the -fold.png file`,
      fix: "Open the page without scrolling and check what the layer hides. Keep the heading clear of it, or show the layer only after the heading has scrolled past." };
  }],
  ["price-first-screen", (d) => {
    const m = Object.values(d).filter((x) => x.fold?.price && x.fold.price.state !== "shown" && !x.fold.price.overlay && x.fold.buttons?.some((b) => buys.test(b)))
      .sort((a, b) => widthOf(a) - widthOf(b))[0];
    const p = m?.fold.price;
    return p && { severity: "medium", category: "Detail", rule: "detail.price-stands-out",
      title: `The first screen shows “${m.fold.buttons.find((b) => buys.test(b))}” but not the price (${p.text}) at ${widthOf(m)} CSS px. The price ${p.state === "below" ? `starts at ${p.top} CSS px, below the ${m.meta.height} px screen` : `is behind ${p.by}`}.`,
      where: p.where, evidence: `fold.price and fold.buttons at ${widthOf(m)} CSS px; the -fold.png file`,
      fix: "Check that the first amount found is the item's price. Show it on the first screen beside the buy button, or keep the button out of view until the price has been seen." };
  }],
  ["price-plain", (d) => {
    // Only beside a buy button: on a list the first amount belongs to one card of many. Size and weight are
    // measured. Whether a colour or a background sets the price apart is for the eye, so its colour is quoted.
    const plain = (x) => { const p = x.fold?.price, body = px(x.type?.body); return p?.size > 0 && body > 0 && p.size <= body && p.weight < 600 && !p.overlay && x.fold.buttons?.some((b) => buys.test(b)); };
    const m = Object.values(d).filter(plain).sort((a, b) => widthOf(a) - widthOf(b))[0];
    const p = m?.fold.price;
    return p && { severity: "medium", category: "Detail", rule: "detail.price-stands-out",
      title: `The price (${p.text}) is set in ${p.size} px type of weight ${p.weight}, no larger than most of the page’s text (${m.type.body}), at ${widthOf(m)} CSS px. Its colour is ${p.colour}.`,
      where: p.where, evidence: `fold.price and type.body at ${widthOf(m)} CSS px`,
      fix: "Check that the first amount found is the item's price, and whether a colour or a background of its own sets it apart from the item's name and the text around it. If not, set it larger than body text or in bold, so it is the first thing read in the buy area." };
  }],
  ["slow-paint", (d) => {
    const m = Object.values(d).filter((x) => x.meta.lcpMs > 2500).sort((a, b) => b.meta.lcpMs - a.meta.lcpMs)[0];
    return m && { severity: "low", category: "Speed", rule: "performance.fast-first-view",
      title: `Largest Contentful Paint was ${(m.meta.lcpMs / 1000).toFixed(2)} s at ${widthOf(m)} CSS px in one lab load.`,
      where: m.meta.url, evidence: `meta.lcpMs before scrolling${m.images?.oversized?.length ? `; ${n(m.images.oversized.length, "picture")} far larger than drawn (images.oversized)` : ""}`, fix: "Repeat under documented conditions and check field data where available. Profile the LCP element before choosing an optimization." };
  }],
  ["layout-shift", (d) => {
    const m = Object.values(d).filter((x) => x.meta.cls > 0.1).sort((a, b) => b.meta.cls - a.meta.cls)[0];
    return m && { severity: "low", category: "Speed", rule: "performance.fast-first-view",
      title: `Layout shift measured ${m.meta.cls} before scrolling at ${widthOf(m)} CSS px in one lab load.`,
      where: m.meta.url, evidence: `meta.cls before scrolling${m.images?.noSize ? `; ${m.images.noSize} of ${n(m.images.total, "picture")} reserve no space (images.noSize)` : ""}`, fix: "Record a performance trace to identify which element moved and what caused the shift." };
  }],
  // Content the visitor does not get whole: pictures that fail to load or are stretched past their file, text that
  // is cut off, and boxes that scroll inside the page. Each reports the width where it shows most.
  ["broken-pictures", (d) => {
    const m = most(d, (x) => x.images?.brokenTotal), i = m?.images;
    return m && { severity: "medium", category: "Pictures", rule: "performance.works-when-extras-fail",
      title: `${n(i.brokenTotal, "picture")} did not load at ${widthOf(m)} CSS px.`,
      where: list(i.broken, 3, i.brokenTotal), evidence: `images.broken at ${widthOf(m)} CSS px`, fix: "Open each address. Fix or remove the ones that fail, and check what the visitor sees in their place." };
  }],
  ["blurry-pictures", (d) => {
    const m = most(d, (x) => x.images?.blurryTotal), i = m?.images;
    return m && { severity: "low", category: "Pictures", rule: "media.sharp-images",
      title: `${n(i.blurryTotal, "picture")} of ${i.total} ${i.blurryTotal === 1 ? "is" : "are"} drawn larger than the file holds at ${widthOf(m)} CSS px, so ${i.blurryTotal === 1 ? "it looks" : "they look"} soft.`,
      where: list(i.blurry, 3, i.blurryTotal), evidence: `images.blurry at ${widthOf(m)} CSS px (file width against drawn width times the device pixel ratio)`,
      fix: "Look at each one on the device. Serve item and hero pictures at the drawn size times the pixel ratio (srcset), and leave decoration as it is." };
  }],
  ["clipped-text", (d) => {
    const m = most(d, (x) => x.content?.clippedTotal), c = m?.content;
    return m && { severity: "low", category: "Reading", rule: "content.mark-hidden-content",
      title: `${n(c.clippedTotal, "text")} ${c.clippedTotal === 1 ? "is" : "are"} cut off by ${c.clippedTotal === 1 ? "its" : "their"} box at ${widthOf(m)} CSS px.`,
      where: list(c.clipped.map((x) => `${x.where} “${x.text}”`), 3, c.clippedTotal), evidence: `content.clipped at ${widthOf(m)} CSS px`,
      fix: "Check that each cut ends in a visible sign (a fade, an ellipsis, “more”) and that the full text can be reached. Names and prices should not be cut at all." };
  }],
  ["cut-controls", (d) => {
    const m = most(d, (x) => x.content?.cutControlsTotal), c = m?.content, all = c?.cutControlsTotal;
    return m && { severity: "low", category: "Layout", rule: "performance.no-overlap-at-any-width",
      title: `${n(all, "control")} ${all === 1 ? "is" : "are"} partly cut off by a box around ${all === 1 ? "it" : "them"} at ${widthOf(m)} CSS px.`,
      where: list(c.cutControls.map((x) => `${x.where}${x.name ? ` “${x.name}”` : ""} (${Math.round(x.shown * 100)}% shown, cut by ${x.by})`), 3, all),
      evidence: `content.cutControls at ${widthOf(m)} CSS px`,
      fix: "Find each one on the screen files. Move it inside the box that cuts it, or let that box show it whole, then check that the whole control shows and can be pressed." };
  }],
  ["scroll-boxes", (d) => {
    // The list is cut to ten; a capture from before the total was saved counts the list.
    const total = (x) => x.content?.scrollBoxesTotal ?? x.content?.scrollBoxes?.length;
    const m = most(d, total), b = m?.content.scrollBoxes, all = m && total(m);
    return m && { severity: "medium", category: "Reading", rule: "content.no-scroll-box-inside-page",
      title: `${all === 1 ? "1 box in the page scrolls" : `${all} boxes in the page scroll`} separately at ${widthOf(m)} CSS px.`,
      where: list(b.map((x) => `${x.where} (${x.height} px box, ${x.content} px of content)`), 3, all), evidence: `content.scrollBoxes at ${widthOf(m)} CSS px`,
      fix: "Scroll each one by touch and by wheel. Let the content take its full height in the page, or fold it behind a control that opens it." };
  }],
  ["console-errors", (d) => {
    const e = findWidest(d)?.meta.consoleErrors || [];
    return e.length > 0 && { severity: "low", category: "Reliability", rule: "performance.works-when-extras-fail",
      title: `${n(e.length, "console error")} during capture.`,
      where: findWidest(d).meta.url, evidence: list(e.map((x) => x.slice(0, 80)), 2), fix: "Reproduce the error and check whether it affects a visitor task." };
  }],
  ["page-language", (d) => {
    const m = findWidest(d)?.meta;
    return m && !m.lang && { severity: "medium", category: "Accessibility", rule: "accessibility.page-language-declared",
      title: "the page does not say its language (no lang on <html>), so screen readers may read it with the wrong voice.",
      where: "html", evidence: "meta.lang", fix: 'Add lang="en" (or the page\'s language) to <html>.' };
  }],
  ["line-length", (d) => {
    const l = findWidest(d)?.type.longLines || [], total = findWidest(d)?.type.longLinesTotal ?? l.length;
    return total > 0 && { severity: "medium", category: "Reading", rule: "content.line-length-readable",
      title: `${n(total, "paragraph")} estimated at over 80 characters per line (longest listed ${Math.max(...l.map((x) => x.charsPerLine))}). The yardstick is 45 to 75.`,
      where: list(l.map((x) => x.where), 3, total), evidence: `type.longLines at ${widthOf(findWidest(d))} CSS px`, fix: "Cap the text column at about 65ch." };
  }],
  ["line-height", (d) => {
    const t = findWidest(d)?.type.tightBody || [], total = findWidest(d)?.type.tightBodyTotal ?? t.length;
    return total > 0 && { severity: "low", category: "Reading", rule: "system.line-height",
      title: `${n(total, "long paragraph")} with line height under 1.4 (tightest listed ${Math.min(...t.map((x) => x.lineHeight))}). The yardstick is 1.4 to 1.6.`,
      where: list(t.map((x) => x.where), 3, total), evidence: `type.tightBody at ${widthOf(findWidest(d))} CSS px`, fix: "Set body line-height to 1.5." };
  }],
];
// Stable ids keep review marks aligned when a run is re-drafted.
export function draftFindings(pages) {
  return pages.flatMap((p) => CHECKS.flatMap(([name, check]) => {
    const finding = check(p.data);
    return finding ? [{ id: `${name}:${p.slug}`, origin: "measured", page: p.slug, ...finding,
      source: ruleInfo(finding.rule).source, shots: p.shots ?? [] }] : [];
  }));
}

const RANK = { high: 0, medium: 1, low: 2 };
export function renderReport(run) {
  const { review = {} } = run;
  const ranked = [...run.findings].sort((a, b) => RANK[a.severity] - RANK[b.severity]);
  const reviewed = ranked.filter((f) => f.origin === "judgement");
  const confirmed = reviewed.filter((f) => f.confidence === "confirmed");
  const candidates = ranked.filter((f) => !confirmed.includes(f));
  const out = [
    `# UI/UX audit of ${run.site} (${run.date})`,
    "",
    "## Scope",
    "",
    `Collector captures at configured viewport widths of ${run.widths.join(", ")} px in Chromium. Narrow profiles use mobile emulation.`,
    "",
    ...run.pages.map((p) => `- ${p.url} · ${p.captures.map(({ width, state, status, landedUrl }) =>
      `${width} px ${state}${state === "unavailable" && status != null ? ` (${status})` : ""}${landedUrl && landedUrl !== p.url ? ` → ${landedUrl}` : ""}`).join(", ")}`),
    "",
    ...(review.scope || []).map((x) => `- ${x}`),
    "",
  ];
  const section = (title, findings, intro) => {
    out.push(`## ${title}`, "", intro, "");
    findings.forEach((f, i) => {
      const page = run.pages.find((p) => p.slug === f.page);
      const source = f.source ? `[${f.rule}](${f.source})` : f.rule;
      out.push(
        `${i + 1}. **${f.category}** · ${f.severity}${f.confidence ? ` · ${f.confidence}` : ""} · ${f.title}  \`${f.id}\``,
        `   - Where · ${page && page.url !== f.where ? `${page.url} · ` : ""}${f.where}`,
        ...(f.steps ? [`   - Reproduce · ${f.steps}`] : []),
        `   - Evidence · ${[f.evidence, ...(f.shots || []).map((s) => `[${path.basename(s)}](${s})`)].filter(Boolean).join(" · ")}`,
        ...(f.impact ? [`   - Impact · ${f.impact}`] : []),
        `   - Fix · ${f.fix}`,
        ...(f.verify ? [`   - Verify · ${f.verify}`] : []),
        `   - Basis · ${source}`,
        "");
    });
  };
  section("Top fixes", confirmed.slice(0, 10), confirmed.length ? "" : "No findings have been confirmed in the review.");
  if (confirmed.length > 10) section("Additional confirmed findings", confirmed.slice(10), "");
  if (candidates.length) section("Candidates to verify", candidates, "Use the evidence to reproduce each candidate and establish its effect on a task.");
  if (review.keep?.length) out.push("## Keep", "", ...review.keep.map((x) => `- ${x}`), "");
  out.push("## Passed", "", run.passed.length ? run.passed.map((x) => `- ${x}`).join("\n") : "No check was recorded as passed.", "",
    "## Not tested", "", run.notTested.map((x) => `- ${x}`).join("\n"), "");
  return out.join("\n").replace(/\n{3,}/g, "\n\n");
}

export const notTested = (keyboardPass) => [
  `Interaction states and complete journeys: ${keyboardPass ? "activating controls, widget keys, dialogs" : "keyboard operation"}, form errors, checkout and screen readers.${keyboardPass ? " The keyboard pass only presses Tab." : ""}`,
  "Contrast over images or other backgrounds that the collector cannot resolve. Check these in the rendered view.",
  "Real-user performance and responsiveness to input. Load measurements are individual lab samples.",
  "Usability with representative users and effects on conversion.",
];

// Keep the manual review and rebuild measured candidates from captures still on disk.
export function writeRun(dir, { site, origin, date, widths = [1280, 390], skipped = [] }) {
  const widthDir = (w) => path.join(dir, String(w));
  const filenames = new Set(widths.flatMap((w) => fs.existsSync(widthDir(w))
    ? fs.readdirSync(widthDir(w)).filter((f) => f.endsWith(".json")) : []));
  const pages = [...filenames].sort().map((f) => {
    const slug = f.replace(/\.json$/, "");
    const snapshots = Object.fromEntries(widths.map((w) => [w, path.join(widthDir(w), f)])
      .filter(([, file]) => fs.existsSync(file)).map(([w, file]) => [w, JSON.parse(fs.readFileSync(file, "utf8"))]));
    const data = Object.fromEntries(Object.entries(snapshots).filter(([, m]) => m.type && m.meta.status >= 200 && m.meta.status < 400));
    const meta = (snapshots[widths[0]] ?? Object.values(snapshots)[0]).meta;
    const url = meta.requestedUrl ?? meta.url;
    const captures = widths.map((width) => ({
      width, status: snapshots[width]?.meta.status ?? null,
      state: data[width] ? "captured" : snapshots[width] ? "unavailable" : "missing",
      ...(data[width] ? { landedUrl: data[width].meta.url } : {}),
    }));
    const shots = Object.keys(data).map((w) => `shots/${slug}-${w}.png`).filter((shot) => fs.existsSync(path.join(dir, shot)));
    return { slug, url, status: meta.status, data, captures, shots };
  });
  const ok = pages.filter((p) => Object.keys(p.data).length);
  const file = path.join(dir, "findings.json");
  const previous = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
  const kept = (previous.findings ?? []).filter((f) => f.origin === "judgement");
  for (const f of kept) f.source ||= ruleInfo(f.rule).source;
  const findings = draftFindings(ok);
  const review = previous.review;
  const captureGaps = pages.flatMap((p) => p.captures.filter((c) => c.state !== "captured")
    .map((c) => `${p.url} at ${c.width} px · ${c.state === "missing" ? "capture missing" : `capture unavailable (${c.status ?? "unknown status"})`}.`));
  const skippedGaps = skipped.map(({ url, reason }) => `${url} · ${reason}.`);
  // A page that says it was not found is measured all the same: what was measured is that error page.
  const lost = (m) => m.meta.notFound;
  const lostPages = ok.flatMap((p) => { const m = Object.values(p.data).find(lost); return m ? [`${p.url} · the page says it was not found (“${m.meta.notFound}”) and was served with status ${m.meta.status ?? "unknown"}: the measurements and candidates for this address describe that error page. Check the address.`] : []; });
  const cutShort = ok.flatMap((p) => Object.entries(p.data).filter(([, m]) => m.layers?.complete === false || m.meta.screensError)
    .map(([w, m]) => `${p.url} at ${w} px · the screen files stop ${m.layers ? m.layers.screens.at(-1).y + m.meta.height : 0} px down a ${m.meta.pageHeight} px page${m.meta.screensError ? ` (${m.meta.screensError})` : ""}. The rest was measured but has no screen file.`));
  const widthsOf = (p, has) => Object.entries(p.data).filter(([, m]) => has(m)).map(([w]) => w).join(", ");
  const behindOverlay = ok.filter((p) => widthsOf(p, overlayOf)).map((p) => `${p.url} at ${widthsOf(p, overlayOf)} px · measured with the layer that opens on a first visit still open`
    + `${widthsOf(p, locked) ? `; at ${widthsOf(p, locked)} px the page does not scroll while it is open, so nothing below the first screen was measured` : ""}.`
    + " Layer, first-screen and keyboard results describe that state. To measure the page behind it, capture again with --press naming the control that declines or closes it.");
  const innerScroll = ok.filter((p) => widthsOf(p, (m) => m.meta.scroller)).map((p) => `${p.url} at ${widthsOf(p, (m) => m.meta.scroller)} px · the page itself does not scroll: its content scrolls inside ${Object.values(p.data).find((m) => m.meta.scroller).meta.scroller}.`
    + " Screen files and layers were measured for the first screen only.");
  const noKeys = ok.flatMap((p) => Object.entries(p.data).filter(([, m]) => m.meta.keyboardError).map(([w, m]) => `${p.url} at ${w} px · no keyboard pass (${m.meta.keyboardError}).`));
  // A capture made with --press is not the first-visit state: say what was pressed, where a layer was still open after
  // it, and where the press did not happen.
  const pressedAs = (done, reloaded, open) => (m) => m.meta.pressed?.done === done && (reloaded === undefined || !!m.meta.pressed.reloaded === reloaded) && (open === undefined || !!m.meta.pressed.stillOpen === open);
  const pressNotes = ok.flatMap((p) => {
    const control = Object.values(p.data).find((m) => m.meta.pressed)?.meta.pressed.control, missed = Object.values(p.data).find(pressedAs(false))?.meta.pressed.why;
    // Each width is its own visit: the press can reload the page at one and not at another.
    const after = (reloaded, open, rest) => widthsOf(p, pressedAs(true, reloaded, open)) && `${p.url} at ${widthsOf(p, pressedAs(true, reloaded, open))} px · measured after pressing ${control}${rest}`;
    return [after(false, false, ": what opens on a first visit is not in this capture."),
      after(true, false, ", which reloaded the page: what opens on a first visit is not in this capture, and the status and load figures are from before the press."),
      after(false, true, ", with a layer still open over the page: check that the press closed the one you meant."),
      after(true, true, ", which reloaded the page, with a layer still open over it: check that the press closed the one you meant. The status and load figures are from before the press."),
      widthsOf(p, pressedAs(false)) && `${p.url} at ${widthsOf(p, pressedAs(false))} px · the press on ${control} did not happen (${missed}).`].filter(Boolean);
  });
  // A pass that neither reached the end of the page nor got stuck ran out of presses.
  const keysCut = (m) => m.keyboard && !m.keyboard.wrapped && !m.keyboard.stuck;
  const partKeys = ok.filter((p) => widthsOf(p, keysCut)).map((p) => `${p.url} at ${widthsOf(p, keysCut)} px · the keyboard pass ran out of presses before the end of the tab order: the rest was not walked.`);
  const run = {
    site, origin, date, widths, skipped, review,
    pages: pages.map(({ slug, url, status, captures, shots }) => ({ slug, url, status, captures, shots, audited: captures.some((c) => c.state === "captured") })),
    findings: [...findings, ...kept], passed: review?.passed ?? [],
    notTested: [...captureGaps, ...skippedGaps, ...lostPages, ...cutShort, ...noKeys, ...partKeys, ...behindOverlay, ...innerScroll, ...pressNotes, ...(review?.notTested ?? notTested(ok.some((p) => Object.values(p.data).some((m) => m.keyboard))))],
  };
  fs.writeFileSync(file, JSON.stringify(run, null, 1) + "\n");
  fs.writeFileSync(path.join(dir, "report.md"), renderReport(run));
  return { run, ok, pages, measured: findings.length, kept: kept.length };
}

// CLI: npm run report -- <run dir>  re-drafts from the saved measurements (no new page loads) and re-renders report.md.
// Use it after adding judgement findings to findings.json, or after changing a check, to re-score old runs offline.
if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  for (const arg of process.argv.slice(2)) {
    const dir = path.resolve(arg);
    if (!fs.existsSync(path.join(dir, "findings.json"))) { console.error(`skip ${arg}: no findings.json (run npm run audit first)`); continue; }
    const old = JSON.parse(fs.readFileSync(path.join(dir, "findings.json"), "utf8"));
    const { measured, kept } = writeRun(dir, old);
    console.log(`${path.relative(ROOT, dir)}: ${measured} measured, ${kept} judgement findings`);
  }
}
