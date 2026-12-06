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
  "wcag-1.3.5": ["Identify input purpose", "https://www.w3.org/WAI/WCAG22/quickref/#identify-input-purpose"],
  "wcag-3.1.1": ["Language of page", "https://www.w3.org/WAI/WCAG22/quickref/#language-of-page"],
  "system.type-sizes": ["Few font sizes on one page", YARDSTICK],
  "system.font-weights": ["Two or three font weights", YARDSTICK],
  "system.typefaces": ["One or two typefaces", YARDSTICK],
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
const n = (count, word) => `${count} ${count === 1 ? word : word + "s"}`;
export const ruleInfo = (id) => {
  const r = RULES.get(id);
  if (r) return { title: r.title.en, source: bestSource(id, r.sources) };
  const o = OTHER[id];
  if (o) return { title: o[0], source: o[1] };
  if (/^rams-\d+$/.test(id)) return { title: `Dieter Rams, principle ${id.slice(5)}`, source: "https://www.vitsoe.com/us/about/good-design" };
  if (/^wcag-/.test(id)) return { title: `WCAG 2.2 ${id.slice(5)}`, source: "https://www.w3.org/WAI/WCAG22/quickref/" };
  return { title: id, source: "" };
};

const list = (xs, n = 3) => xs.slice(0, n).join("; ") + (xs.length > n ? `; and ${xs.length - n} more` : "");
const px = (v) => parseFloat(v);

// One check = one possible finding per page. d = { 1280: data, 390: data } (either may be missing).
// Each returns null (passed) or { severity, category, rule, title, where, evidence, fix }.
const CHECKS = [
  ["contrast", (d) => {
    const all = [1280, 390].flatMap((w) => (d[w]?.colour.lowContrast || []).map((x) => ({ ...x, w })));
    const total = Math.max(d[1280]?.colour.lowContrastTotal || 0, d[390]?.colour.lowContrastTotal || 0);
    if (!total) return null;
    const f = all.sort((a, b) => a.ratio - b.ratio)[0];
    return { severity: f.ratio < 3 || total >= 5 ? "high" : "medium", category: "Contrast", rule: "accessibility.text-contrast-sufficient",
      title: `Contrast: ${n(total, "piece")} of text under the standard; the faintest is ${f.ink} on ${f.ground} at ${f.ratio}:1 (${f.size}, "${f.text}"). WCAG 2.2 asks ${f.need}:1.`,
      where: list([...new Set(all.map((x) => x.where))]), evidence: `colour.lowContrast at ${f.w} px`,
      fix: `Darken ${f.ink} (or lighten its background) until it reaches ${f.need}:1 against ${f.ground}.` };
  }],
  ["tap-targets", (d) => {
    const t = d[390]?.targets;
    if (!t?.smallTotal) return null;
    return { severity: t.belowAATotal ? "high" : "medium", category: "Tap targets", rule: "mobile.tap-target-size",
      title: `Tap targets: ${n(t.smallTotal, "control")} smaller than 44 px at 390 px, ${t.belowAATotal} of them under 24 px (the WCAG AA floor). The yardstick is 44 px.`,
      where: list(t.small.map((x) => `${x.where} "${x.label}" ${x.w}x${x.h}`)), evidence: "targets.small at 390 px",
      fix: "Give each link and button at least 44 x 44 px of hit area with padding or a larger ::before, starting with the smallest." };
  }],
  ["sideways", (d) => {
    const m = d[390]?.meta;
    if (!m?.sideways) return null;
    return { severity: "high", category: "Layout", rule: "performance.no-overlap-at-any-width",
      title: `Layout: the page scrolls sideways at 390 px (${m.scrollWidth} px wide on a 390 px screen).`,
      where: m.url, evidence: "meta.scrollWidth at 390 px", fix: "Find the element wider than the screen and let it wrap or shrink (max-width: 100%)." };
  }],
  ["headings", (d) => {
    const h = d[1280]?.headings || d[390]?.headings;
    if (!h || (h.h1 === 1 && !h.skips.length)) return null;
    const bits = [h.h1 !== 1 && `${h.h1} main headings (h1)`, h.skips.length && `${h.skips.length} skipped levels (${list(h.skips, 2)})`].filter(Boolean);
    return { severity: h.h1 === 0 ? "medium" : "low", category: "Headings", rule: "accessibility.page-titles-and-heading-order",
      title: `Headings: ${bits.join(", ")}. The standard is one h1 and no skipped levels.`,
      where: "h1-h6", evidence: "headings.h1, headings.skips", fix: h.h1 !== 1 ? "Mark the page's one main title as h1 and the rest as h2 and below." : "Use the next heading level down instead of jumping levels." };
  }],
  ["form-labels", (d) => {
    const un = (d[1280]?.forms || []).flatMap((f) => f.unlabelled);
    if (!un.length) return null;
    const ph = un.filter((u) => u.includes("placeholder only"));
    return { severity: "high", category: "Forms", rule: ph.length ? "forms.label-stays-visible" : "accessibility.controls-and-fields-have-names",
      title: `Forms: ${n(un.length, "field")} without a label${ph.length ? `, ${ph.length} of them with only placeholder text that disappears on typing` : ""}. The standard is a visible label on every field.`,
      where: list(un), evidence: "forms[].unlabelled at 1280 px", fix: "Add a visible <label for> above each field; keep the placeholder only as an example." };
  }],
  ["field-font", (d) => {
    const small = (d[390]?.forms || []).flatMap((f) => f.under16px);
    if (!small.length) return null;
    return { severity: "medium", category: "Forms", rule: "content.readable-font-size",
      title: `Forms: ${n(small.length, "field")} with text under 16 px at 390 px, so iPhones zoom in when they are tapped. The yardstick is 16 px.`,
      where: list(small), evidence: "forms[].under16px at 390 px", fix: "Set input, select and textarea font-size to 16 px on phones." };
  }],
  ["autocomplete", (d) => {
    const rows = (d[1280]?.forms || []).flatMap((f) => f.rows).filter((r) => !r.autocomplete && (["email", "tel"].includes(r.type) || /name|mail|phone|tel|address|zip|postal|city/i.test(r.name)));
    if (!rows.length) return null;
    return { severity: "low", category: "Forms", rule: "wcag-1.3.5",
      title: `Forms: ${n(rows.length, "personal-detail field")} without an autocomplete hint, so browsers cannot fill them in.`,
      where: list(rows.map((r) => r.name || r.where)), evidence: "forms[].rows autocomplete", fix: 'Add autocomplete="name", "email", "tel", "postal-code" and so on.' };
  }],
  ["img-alt", (d) => {
    const i = d[1280]?.images;
    const total = i?.noAltTotal ?? i?.noAlt.length;
    if (!total) return null;
    return { severity: "medium", category: "Pictures", rule: "accessibility.meaningful-images-have-text",
      title: `Pictures: ${total} of ${i.total} pictures have no alt attribute. Every picture needs one (empty for decoration).`,
      where: list(i.noAlt), evidence: "images.noAlt at 1280 px", fix: 'Describe meaningful pictures in alt; give decorative ones alt="".' };
  }],
  ["unnamed-controls", (d) => {
    const u = d[1280]?.names.unnamed || [], total = d[1280]?.names.unnamedTotal ?? u.length;
    if (!total) return null;
    return { severity: "high", category: "Names", rule: "accessibility.controls-and-fields-have-names",
      title: `Names: ${n(total, "link or button")} without text or label a screen reader can read.`,
      where: list(u.map((x) => x.where)), evidence: "names.unnamed at 1280 px", fix: "Add visible text or an aria-label that says what each one does." };
  }],
  ["vague-links", (d) => {
    const v = d[1280]?.names.vagueLinks || [], total = d[1280]?.names.vagueLinksTotal ?? v.length;
    if (!total) return null;
    return { severity: "medium", category: "Links", rule: "accessibility.link-text-names-destination",
      title: `Links: ${n(total, "link")} saying only "${v[0].text}" or similar, not where they lead.`,
      where: list(v.map((x) => `${x.where} -> ${x.href}`)), evidence: "names.vagueLinks", fix: 'Name the destination: "Read the delivery terms", not "Read more".' };
  }],
  ["type-sizes", (d) => {
    const t = d[1280];
    if (!t) return null;
    const defined = t.tokens.fontSizes.length, limit = defined || 6, n = t.type.sizes.length;
    if (n <= limit) return null;
    return { severity: "medium", category: "Type", rule: "system.type-sizes",
      title: `Type: ${n} font sizes on the page (${list(t.type.sizes.map((s) => s.value), 8)}). ${defined ? `The site's tokens define ${defined}.` : "The default yardstick is 6."}`,
      where: t.meta.url, evidence: "type.sizes at 1280 px", fix: "Map each size to the nearest step of one type scale and drop the in-between sizes." };
  }],
  ["tiny-text", (d) => {
    const tiny = (d[390]?.type.sizes || []).filter((s) => px(s.value) < 12);
    if (!tiny.length) return null;
    return { severity: "medium", category: "Type", rule: "content.readable-font-size",
      title: `Type: ${tiny.reduce((a, s) => a + s.n, 0)} pieces of text under 12 px at 390 px (${list(tiny.map((s) => s.value))}). Nothing should be under 12 px.`,
      where: d[390].meta.url, evidence: "type.sizes at 390 px", fix: "Raise the smallest text to 12 px or more; body text to 16 px." };
  }],
  ["font-weights", (d) => {
    const w = d[1280]?.type.weights || [];
    return w.length > 3 && { severity: "low", category: "Type", rule: "system.font-weights",
      title: `Type: ${w.length} font weights (${list(w.map((x) => x.value), 6)}). The default yardstick is 2 to 3.`,
      where: d[1280].meta.url, evidence: "type.weights at 1280 px", fix: "Keep regular, one strong weight, and at most one more." };
  }],
  ["typefaces", (d) => {
    const f = d[1280]?.type.families || [];
    return f.length > 2 && { severity: "low", category: "Type", rule: "system.typefaces",
      title: `Type: ${f.length} typefaces (${list(f.map((x) => x.value), 5)}). The default yardstick is 1, at most 2.`,
      where: d[1280].meta.url, evidence: "type.families at 1280 px", fix: "Use one family for text and at most one for headings." };
  }],
  ["text-colours", (d) => {
    const c = d[1280]?.colour.text || [];
    return c.length > 5 && { severity: "low", category: "Colour", rule: "system.text-colours",
      title: `Colour: ${c.length} text colours (${list(c.map((x) => x.value), 6)}). The default yardstick is 3 plus white on dark.`,
      where: d[1280].meta.url, evidence: "colour.text at 1280 px", fix: "Merge near-identical greys into primary, secondary and muted text colours." };
  }],
  ["radii", (d) => {
    const t = d[1280];
    const r = t?.shape.radii || [];
    const limit = t?.tokens.radii.length || 3;
    return r.length > limit && { severity: "low", category: "Shape", rule: "system.radii",
      title: `Shape: ${r.length} corner radii (${list(r.map((x) => x.value), 6)}). ${t.tokens.radii.length ? `The site's tokens define ${limit}.` : "The default yardstick is 3."}`,
      where: t.meta.url, evidence: "shape.radii at 1280 px", fix: "Use one radius for controls, one for containers, and full for pills." };
  }],
  ["button-looks", (d) => {
    const b = d[1280]?.shape.controlLooks || [];
    return b.length > 3 && { severity: "medium", category: "Buttons", rule: "system.button-looks",
      title: `Buttons: ${b.length} different button looks on one page. The default yardstick is 3 (main, secondary, text).`,
      where: list(b.map((x) => `${x.example} (${x.value})`), 4), evidence: "shape.controlLooks at 1280 px", fix: "Make every button one of three components with fixed height, radius and padding." };
  }],
  ["fixed-bars", (d) => {
    const f = (d[390]?.fixed || []).sort((a, b) => b.share - a.share)[0];
    return f?.share >= 0.3 && { severity: "high", category: "Mobile", rule: "mobile.fixed-bars-leave-room",
      title: `Mobile: a fixed or sticky layer covers ${Math.round(f.share * 100)}% of the 390 px screen (${f.h} px high).`,
      where: f.where, evidence: "fixed at 390 px; check the screenshot (often a cookie or sign-up layer)", fix: "Shrink it to a slim bar or let visitors close it with one tap; keep the page's buttons visible." };
  }],
  ["slow-paint", (d) => {
    const w = [390, 1280].find((x) => d[x]?.meta.lcpMs > 2500);
    return w && { severity: "medium", category: "Speed", rule: "performance.fast-first-view",
      title: `Speed: the largest element painted after ${(d[w].meta.lcpMs / 1000).toFixed(1)} s at ${w} px (one lab load). The target is 2.5 s.`,
      where: d[w].meta.url, evidence: "meta.lcpMs", fix: "Find the largest picture or text block in the first screen and load it first (preload, smaller file, no render-blocking scripts)." };
  }],
  ["layout-shift", (d) => {
    const w = [390, 1280].find((x) => d[x]?.meta.cls > 0.1);
    return w && { severity: "low", category: "Speed", rule: "performance.fast-first-view",
      title: `Speed: content jumps while loading (layout shift ${d[w].meta.cls} at ${w} px). The target is 0.1 or less.`,
      where: d[w].meta.url, evidence: "meta.cls", fix: "Reserve space for pictures, banners and embeds (width and height or aspect-ratio)." };
  }],
  ["console-errors", (d) => {
    const e = d[1280]?.meta.consoleErrors || [];
    return e.length > 0 && { severity: "low", category: "Reliability", rule: "performance.works-when-extras-fail",
      title: `Reliability: ${n(e.length, "script error")} in the browser console on load.`,
      where: d[1280].meta.url, evidence: list(e.map((x) => x.slice(0, 80)), 2), fix: "Fix or remove the failing scripts; check nothing visible depends on them." };
  }],
  ["page-language", (d) => {
    const m = d[1280]?.meta;
    return m && !m.lang && { severity: "medium", category: "Accessibility", rule: "wcag-3.1.1",
      title: "Accessibility: the page does not say its language (no lang on <html>), so screen readers may read it with the wrong voice.",
      where: "html", evidence: "meta.lang", fix: 'Add lang="en" (or the page\'s language) to <html>.' };
  }],
  ["line-length", (d) => {
    const l = d[1280]?.type.longLines || [], total = d[1280]?.type.longLinesTotal ?? l.length;
    return total > 0 && { severity: "medium", category: "Reading", rule: "content.line-length-readable",
      title: `Reading: ${n(total, "paragraph")} running over 80 characters a line at 1280 px (longest listed ${Math.max(...l.map((x) => x.charsPerLine))}). The yardstick is 45 to 75.`,
      where: list(l.map((x) => x.where)), evidence: "type.longLines at 1280 px", fix: "Cap the text column at about 65ch." };
  }],
  ["line-height", (d) => {
    const t = d[1280]?.type.tightBody || [], total = d[1280]?.type.tightBodyTotal ?? t.length;
    return total > 0 && { severity: "low", category: "Reading", rule: "system.line-height",
      title: `Reading: ${n(total, "long paragraph")} with line height under 1.4 (tightest listed ${Math.min(...t.map((x) => x.lineHeight))}). The yardstick is 1.4 to 1.6.`,
      where: list(t.map((x) => x.where)), evidence: "type.tightBody at 1280 px", fix: "Set body line-height to 1.5." };
  }],
];
export const CHECK_NAMES = CHECKS.map(([n]) => n);

// pages: [{ slug, url, data: { 1280, 390 } }] -> findings with stable ids "<check>:<slug>", so re-drafting a run
// (npm run report) keeps its marks lined up. A new audit is a new run folder with its own marks.
export function draftFindings(pages) {
  const findings = [], passed = new Set(CHECK_NAMES);
  for (const p of pages) {
    for (const [name, check] of CHECKS) {
      const f = check(p.data);
      if (!f) continue;
      passed.delete(name);
      findings.push({ id: `${name}:${p.slug}`, origin: "measured", page: p.slug, ...f, source: ruleInfo(f.rule).source,
        shots: Object.keys(p.data).map((w) => `shots/${p.slug}-${w}.png`) });
    }
  }
  return { findings, passed: [...passed] };
}

const RANK = { high: 0, medium: 1, low: 2 };
export function renderReport(run) {
  const fs_ = [...run.findings].sort((a, b) => RANK[a.severity] - RANK[b.severity]);
  const out = [
    `# UI/UX audit: ${run.site} (${run.date})`,
    `Pages: ${run.pages.map((p) => `${p.url} (status ${p.status})`).join(", ")} at ${run.widths.join(" and ")} px. Read-only: no forms sent, no accounts made, robots.txt respected.`,
    "",
    run.findings.some((f) => f.origin === "judgement") ? "" : "Draft: measured findings only. Judgement findings (J01 ...) are added when Claude runs the skill on this folder.",
    "",
    "## Top fixes",
    "",
  ];
  fs_.forEach((f, i) => out.push(
    `${i + 1}. [${f.severity}] ${f.title}  \`${f.id}\``,
    `   Where: ${f.where}`,
    `   Evidence: ${f.evidence}; ${f.shots?.join(", ") || ""}`,
    `   Rule: ${f.rule}, ${f.source}`,
    `   Fix: ${f.fix}`,
    ""));
  if (!fs_.length) out.push("No measured problems.", "");
  out.push("## Passed", "", run.passed.length ? `Measured and passed: ${run.passed.join(", ")}.` : "Nothing passed every page.", "",
    "## Not tested", "", run.notTested.join(" "), "");
  return out.join("\n").replace(/\n{3,}/g, "\n\n");
}

export const NOT_TESTED = ["Anything that needs a form send, a sign-in, a purchase or a search (error messages, checkout, accounts).",
  "Keyboard focus and screen-reader order (needs a person or a scripted keyboard pass).",
  "Judgement rules: menu wording, offer on the first screen, trust, content; Claude adds these when the skill runs."];

// Build findings.json and report.md from the measurements saved in a run folder. Judgement findings already in
// findings.json are kept, so re-drafting after a check or rule change never loses Claude's or the owner's work.
export function writeRun(dir, { site, origin, date, widths = [1280, 390] }) {
  const pages = fs.readdirSync(path.join(dir, String(widths[0]))).filter((f) => f.endsWith(".json")).map((f) => {
    const slug = f.replace(/\.json$/, "");
    const data = Object.fromEntries(widths.map((w) => [w, path.join(dir, String(w), f)]).filter(([, file]) => fs.existsSync(file))
      .map(([w, file]) => [w, JSON.parse(fs.readFileSync(file, "utf8"))]));
    return { slug, url: data[widths[0]].meta.url, status: data[widths[0]].meta.status, data };
  });
  // A page that did not load (error, 403 bot wall, timeout) is reported as not audited, never measured.
  const ok = pages.filter((p) => widths.every((w) => p.data[w]?.type && p.data[w].meta.status < 400));
  const file = path.join(dir, "findings.json");
  const kept = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")).findings.filter((f) => f.origin === "judgement") : [];
  for (const f of kept) f.source ||= ruleInfo(f.rule).source;
  const { findings, passed } = draftFindings(ok);
  const run = {
    site, origin, date, widths,
    pages: pages.map(({ slug, url, status }) => ({ slug, url, status, audited: ok.some((p) => p.slug === slug) })),
    findings: [...findings, ...kept], passed: ok.length ? passed : [], notTested: NOT_TESTED,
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
