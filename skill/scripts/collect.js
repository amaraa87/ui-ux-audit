// Measures the page that is open, at the current window width, the way a UI audit counts it.
// Read-only: it clicks nothing, types nothing and sends nothing.
//
// The file is one function expression, so it runs anywhere a page can evaluate code:
//   Playwright MCP:  browser_evaluate with function = the contents of this file
//   Node Playwright: await page.evaluate(`(${fs.readFileSync("collect.js", "utf8")})()`)
//   DevTools:        paste it, then call the result: (<paste>)()
// It returns plain JSON. scripts/audit-pages.mjs runs it over many pages and widths.
() => {
  const W = window.innerWidth;
  const H = window.innerHeight;
  // A phone by its width, or any profile whose pointer is a finger (the tablet capture): tap targets are measured.
  const touchScreen = W <= 480 || matchMedia("(pointer: coarse)").matches;
  const cs = (el, p) => getComputedStyle(el, p);
  // Drawn for a sighted visitor: not hidden, not inert or aria-hidden (an embedded preview), not a 1 px
  // screen-reader-only label, and not parked off-screen (a skip link before it is focused).
  // A transparent ancestor hides an element only at or inside a menu, dialog or fixed layer (a closed menu, or a
  // faded fixed wrapper around a nav); elsewhere it is usually a scroll-reveal wrapper that a visitor will see,
  // so it still counts. The right-edge test
  // catches drawers parked off-screen to the right.
  const layer = (e, es) => e.matches("nav, [role=menu], [role=menubar], [role=navigation], dialog, [role=dialog]") || es.position === "fixed";
  const hiddenInLayer = (el) => {
    let faded = false;
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) {
      const es = cs(e);
      if (+es.opacity === 0) faded = true;
      if (faded && layer(e, es)) return true;
    }
    return false;
  };
  const visible = (el) => !el.closest('[inert], [aria-hidden="true"]') && painted(el);
  // `visible` without the inert and aria-hidden test: on screen for the eye, whatever assistive technology is told.
  const painted = (el) => {
    const s = cs(el);
    if (s.display === "none" || s.visibility === "hidden" || +s.opacity === 0 || hiddenInLayer(el)) return false;
    // Default checks only: no box, or inside a closed <details> or hidden="until-found" (content-visibility: hidden).
    if (el.checkVisibility && !el.checkVisibility()) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 1 || r.height <= 1) return false;
    // A fixed element's box is relative to the window, so the scroll offset does not apply to it.
    const [dy, dx] = s.position === "fixed" ? [0, 0] : [scrollY, scrollX];
    return r.bottom + dy > 0 && r.right + dx > 0 && r.left + dx < W;
  };
  // The host of the shadow root an element is in, or null in the document. Read through the prototype and only from
  // a real shadow root: a form control named "host" makes document.host that control.
  const hostOf = (e) => { const root = Node.prototype.getRootNode.call(e); return root instanceof ShadowRoot ? root.host : null; };
  // A short selector a reader can paste into DevTools: tag#id, or tag.class chain under the nearest id.
  const sel = (el) => {
    const part = (e) => {
      if (e.id) return `${e.tagName.toLowerCase()}#${CSS.escape(e.id)}`;
      const cls = [...e.classList].filter((c) => !/[:[\]/]/.test(c)).slice(0, 2).map((c) => "." + CSS.escape(c)).join("");
      // A top-level child of a shadow root has no parent element: its siblings are the shadow root's children.
      const sib = [...(e.parentElement || (hostOf(e) ? Node.prototype.getRootNode.call(e) : null))?.children || []].filter((x) => x.tagName === e.tagName);
      return e.tagName.toLowerCase() + cls + (sib.length > 1 ? `:nth-of-type(${sib.indexOf(e) + 1})` : "");
    };
    const path = [];
    let last = el;
    for (let e = el; e && e.nodeType === 1 && path.length < 4; e = e.parentElement) {
      last = e;
      path.unshift(part(e));
      if (e.id || e === document.body) break;
    }
    // Inside an open shadow root the host comes first. Playwright's CSS selectors pierce shadow roots and read a
    // top-level child of one as a child of its host, so "host > inner" finds it (document.querySelector does not);
    // a path that stops short of the shadow root's top joins the host with a space.
    const host = hostOf(el);
    return (host ? sel(host) + (last.parentElement ? " " : " > ") : "") + path.join(" > ");
  };
  const text = (el, n = 40) => (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, n);
  // A control's name as this scan reads it: its label attributes, its <label>, its text, then a picture or label
  // inside it. The label comes before the text, which for a select is the text of its options.
  // The saved accessibility tree is the authority; this is the quick check behind `names.unnamed`.
  const nameOf = (el) => (el.getAttribute("aria-label") ||
    (el.getAttribute("aria-labelledby") || "").split(/\s+/).map((id) => document.getElementById(id)?.textContent || "").join(" ").trim() ||
    (el.labels?.[0] ? text(el.labels[0], 60) : "") || el.getAttribute("title") || text(el, 60) || el.querySelector("img[alt]")?.alt ||
    el.querySelector("[aria-label]")?.getAttribute("aria-label") || el.querySelector("svg title")?.textContent || el.value || "").trim();
  // What is drawn at a point, inside open shadow roots too: a widget built in one (a chat or shopping pill) is
  // otherwise seen as its host, which is often not the fixed box. A closed shadow root stays opaque.
  // (shadowRoot is read through the prototype, as a form control named "shadowRoot" would answer on a form.)
  const shadowOf = (e) => Object.getOwnPropertyDescriptor(Element.prototype, "shadowRoot").get.call(e);
  const deepAt = (x, y) => {
    let e = document.elementFromPoint(x, y);
    for (let root, inner; e && (root = shadowOf(e)) && (inner = root.elementFromPoint(x, y)) && inner !== e; ) e = inner;
    return e;
  };
  // The parent, or the host at the top of a shadow root.
  const up = (e) => e.parentElement || hostOf(e);
  // Shared with the keyboard pass in audit-pages.mjs, which runs in this page after the measurements.
  window.__uxa = { sel, visible, painted, text, nameOf, deepAt, up, hostOf };
  const count = (map, key) => map.set(key, (map.get(key) || 0) + 1);
  const sorted = (map) => [...map.entries()].sort((a, b) => b[1] - a[1]).map(([value, n]) => ({ value, n }));

  // Colours: computed values may be rgb(), oklab(), color(srgb ...). Paint one pixel to normalise them.
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const memo = new Map();
  const rgba = (c) => {
    if (memo.has(c)) return memo.get(c);
    let out;
    const m = c.match(/^rgba?\(([^)]+)\)$/);
    if (m) {
      const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
      out = [p[0], p[1], p[2], p[3] === undefined ? 1 : p[3]];
    } else {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = "rgba(0,0,0,0)";
      ctx.fillStyle = c;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      out = [d[0], d[1], d[2], d[3] / 255];
    }
    memo.set(c, out);
    return out;
  };
  const hex = (c) => "#" + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const over = (top, under) => [0, 1, 2].map((i) => top[3] * top[i] + (1 - top[3]) * under[i]).concat(1);
  const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  const mediaSelector = "img, video, canvas, svg";
  const mediaByBranch = new WeakMap();
  const mediaIn = (branch) => {
    if (!mediaByBranch.has(branch)) {
      mediaByBranch.set(branch, branch.matches(mediaSelector) ? [branch] : [...branch.querySelectorAll(mediaSelector)]);
    }
    return mediaByBranch.get(branch);
  };
  const pseudoByElement = new WeakMap();
  const pseudoPaint = (el) => {
    if (!pseudoByElement.has(el)) {
      pseudoByElement.set(el, ["::before", "::after"].some((pseudo) => {
        const s = cs(el, pseudo);
        return s.content !== "none" && s.content !== "normal" && s.display !== "none" &&
          (s.backgroundImage !== "none" || rgba(s.backgroundColor)[3] > 0 || s.content.startsWith("url("));
      }));
    }
    return pseudoByElement.get(el);
  };
  const complexPaint = (s) => +s.opacity !== 1 || s.mixBlendMode !== "normal" || s.filter !== "none" ||
    (s.backdropFilter && s.backdropFilter !== "none");
  // Measure solid backgrounds. Overlapping media and generated paint can change the effective colour.
  const ground = (el, rects) => {
    const layers = [];
    let solid = false;
    for (let e = el, child = null; e; child = e, e = e.parentElement) {
      const s = cs(e);
      if (complexPaint(s) || pseudoPaint(e)) return null;
      if (solid) continue;
      if (s.backgroundImage !== "none") return null;
      for (const branch of e.children) {
        if (branch === child || !rects.some((r) => overlaps(r, branch.getBoundingClientRect()))) continue;
        if (pseudoPaint(branch) || mediaIn(branch).some((m) => visible(m) && rects.some((r) => overlaps(r, m.getBoundingClientRect())))) return null;
      }
      const c = rgba(s.backgroundColor);
      if (c[3] > 0) layers.push(c);
      solid = c[3] >= 0.999;
    }
    return layers.reduceRight((under, top) => over(top, under), [255, 255, 255, 1]);
  };

  // What the system defines: custom properties declared in same-origin style sheets.
  const tokens = { total: 0, fontSizes: [], colours: [], radii: [], spacing: [], unreadableSheets: 0 };
  const rootStyle = cs(document.documentElement);
  const seenTok = new Set();
  // One walk over every rule: nested @media/@supports/@layer blocks and @import-ed sheets included.
  let unreadableSheets = 0;
  const eachRule = (rules, visit) => {
    for (const r of rules) {
      visit(r);
      if (r.styleSheet) { try { eachRule(r.styleSheet.cssRules, visit); } catch { unreadableSheets++; } }
      if (r.cssRules) eachRule(r.cssRules, visit);
    }
  };
  let motionReduceRule = false, darkSchemeRule = false;
  const visitRule = (r) => {
      if (r.media && /prefers-reduced-motion/.test(r.media.mediaText)) motionReduceRule = true;
      if (r.media && /prefers-color-scheme:\s*dark/.test(r.media.mediaText)) darkSchemeRule = true;
      if (!r.style) return;
      for (const prop of r.style) {
        if (!prop.startsWith("--") || seenTok.has(prop)) continue;
        seenTok.add(prop);
        const v = (rootStyle.getPropertyValue(prop) || r.style.getPropertyValue(prop)).trim();
        const entry = `${prop}: ${v.slice(0, 40)}`;
        if (/^(#[0-9a-f]{3,8}|rgba?\(|hsla?\(|oklch\(|oklab\(|color\()/i.test(v)) tokens.colours.push(entry);
        else if (/(font|text)[-_]?(size|xs|sm|base|lg|xl)|--text-/i.test(prop) && /(px|rem|em|clamp)/.test(v)) tokens.fontSizes.push(entry);
        else if (/radius|rounded/i.test(prop)) tokens.radii.push(entry);
        else if (/space|spacing|gap|gutter/i.test(prop)) tokens.spacing.push(entry);
      }
  };
  for (const sheet of document.styleSheets) {
    if (/prefers-color-scheme:\s*dark/.test(sheet.media.mediaText)) darkSchemeRule = true;
    try { eachRule(sheet.cssRules, visitRule); } catch { unreadableSheets++; }
  }
  tokens.total = seenTok.size;
  tokens.unreadableSheets = unreadableSheets;

  const sizes = new Map(), chars = new Map(), sizeExample = new Map(), weights = new Map(), families = new Map(), inks = new Map(), surfaces = new Map(), radii = new Map();
  const lowContrast = [], textOnImage = [], longLines = [], tightBody = [];
  let textNodes = 0, unknownContrast = 0;
  const all = [...document.body.querySelectorAll("*")].filter((el) => !el.closest("svg, noscript, template") && visible(el));
  for (const el of all) {
    const s = cs(el);
    const bg = rgba(s.backgroundColor);
    if (bg[3] > 0) count(surfaces, hex(bg) + (bg[3] < 1 ? ` @${Math.round(bg[3] * 100)}%` : ""));
    const rad = s.borderTopLeftRadius;
    if (rad !== "0px" && (bg[3] > 0 || s.borderTopWidth !== "0px" || el.tagName === "IMG")) count(radii, parseFloat(rad) >= 999 ? "full" : rad);
    const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
    if (!own.length) continue;
    const rects = own.flatMap((node) => {
      const range = document.createRange();
      range.selectNodeContents(node);
      return [...range.getClientRects()];
    });
    // Text set outside the window inside a box that is drawn, such as a button label moved off with
    // text-indent: -5000px beside its icon, is not seen: it is not counted, nor checked for contrast.
    const dx = s.position === "fixed" ? 0 : scrollX;
    if (!rects.some((r) => r.width > 0 && r.right + dx > 0 && r.left + dx < W)) continue;
    textNodes++;
    const px = parseFloat(s.fontSize);
    const size = `${Math.round(px * 10) / 10}px`;
    count(sizes, size);
    chars.set(size, (chars.get(size) || 0) + own.reduce((sum, t) => sum + t.textContent.trim().length, 0));
    if (!sizeExample.has(size)) sizeExample.set(size, `"${text(el, 24)}" ${sel(el)}`);
    count(weights, s.fontWeight);
    count(families, s.fontFamily.split(",")[0].replace(/["']/g, "").trim());
    const ink = rgba(s.color);
    count(inks, hex(ink));
    // An inactive control and its label are outside the contrast requirement (a sold-out size), whether it is
    // disabled natively or with aria-disabled.
    if (!el.closest('button:disabled, select:disabled, input:disabled, textarea:disabled, option:disabled, optgroup:disabled, [aria-disabled="true"]') &&
      !el.closest("label")?.control?.matches(':disabled, [aria-disabled="true"]')) {
      const g = ground(el, rects);
      const need = px >= 24 || (px >= 56 / 3 && +s.fontWeight >= 700) ? 3 : 4.5;
      if (!g) {
        unknownContrast++;
        if (textOnImage.length < 15) textOnImage.push({ where: sel(el), text: text(el, 30), colour: hex(ink) });
      } else {
        const r = ratio(over(ink, g), g);
        if (r < need) lowContrast.push({ where: sel(el), text: text(el, 30), ratio: r, need, ink: hex(ink), ground: hex(g), size: s.fontSize });
      }
    }
    // Reading comfort on long paragraphs: characters per line and line height.
    if (el.tagName === "P" && text(el, 2000).length > 160) {
      const lh = s.lineHeight === "normal" ? px * 1.2 : parseFloat(s.lineHeight);
      const lines = Math.max(1, Math.round(el.getBoundingClientRect().height / lh));
      const cpl = Math.round(text(el, 5000).length / lines);
      if (cpl > 80) longLines.push({ where: sel(el), charsPerLine: cpl });
      if (lh / px < 1.4) tightBody.push({ where: sel(el), lineHeight: +(lh / px).toFixed(2) });
    }
  }

  // Controls: every distinct button look, and tap targets on narrow screens.
  const tappables = [...document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=link], [tabindex]:not([tabindex="-1"])')].filter(visible);
  const controlLooks = new Map(), lookExample = new Map(), small = [], unnamed = [], vague = [], cutControls = [];
  // Pointer targets for the spacing test (a focusable box that is no link or button is left out), and the
  // undersized ones to test.
  const pointerTarget = "a[href], button, input, select, textarea, summary, [role=button], [role=link]";
  const targetBoxes = [], undersized = [];
  let targetsTotal = 0;
  // A button or field cut by a box around it: part of it lies outside an ancestor that hides its overflow (hidden
  // or clip on a box that can clip), such as a carousel arrow placed half outside the carousel. A box that scrolls
  // cuts too, but only where the part outside cannot be scrolled to: past the edge its scrolling starts from (top,
  // or bottom in a reversed flex column; left, or right in a right-to-left box or a reversed flex row but not both), or past any edge when it has nothing to scroll on that
  // axis (overflow-x: hidden alone makes overflow-y auto). Where a box scrolls to the part of a control past one of
  // its edges, boxes further out do not cut the control on that axis. Where the control, or a box between it and the cutting box, sits in a row with a sibling of the
  // same tag that lies wholly outside either edge on the axis it crosses (a carousel's next slide), the cut is the
  // carousel's own way of showing more and is not counted. A fixed sibling, such as a drawer parked off-screen, is
  // no slide. An absolutely placed or fixed control escapes a box that is not its containing block and does not
  // hold it. The page's body and root are left out: a page cut at the window's edge is `meta.sideways`.
  // shortcut: the properties that make a containing block as of 2026; add one when a page shows a miss.
  const holdsFixed = (s) => [s.transform, s.translate, s.rotate, s.scale, s.filter, s.perspective, s.backdropFilter, s.offsetPath].some((v) => v && v !== "none") ||
    s.transformStyle === "preserve-3d" || s.contentVisibility === "auto" || /transform|translate|rotate|scale|perspective|filter/.test(s.willChange) ||
    /paint|layout|strict|content/.test(s.contain) || /size/.test(s.containerType || "");
  // The containing block of a placed element, or null for the window or the initial containing block.
  const cbOf = (e) => {
    const fixed = cs(e).position === "fixed";
    for (let a = e.parentElement; a; a = a.parentElement) {
      const s = cs(a);
      if (holdsFixed(s) || (!fixed && (s.position !== "static" || /position/.test(s.willChange)))) return a;
    }
    return null;
  };
  const clips = (box, el) => {
    for (let e = el; e && e !== box; e = e.parentElement) {
      if (/^(absolute|fixed)$/.test(cs(e).position)) { const cb = cbOf(e); if (!cb || !box.contains(cb)) return false; }
    }
    return true;
  };
  const cutShare = (el, r) => {
    let skipX = false, skipY = false;
    for (let C = el.parentElement, path = [el]; C && C !== document.body; path.push(C), C = C.parentElement) {
      const s = cs(C), cx = /hidden|clip/.test(s.overflowX), cy = /hidden|clip/.test(s.overflowY);
      const sx = /auto|scroll/.test(s.overflowX), sy = /auto|scroll/.test(s.overflowY);
      // overflow does nothing on an inline box or one with display: contents, whatever the computed value says.
      if ((!cx && !cy && !sx && !sy) || /^(inline|contents)$/.test(s.display) || !clips(C, el)) continue;
      // The sides that cut. Scrolling starts at the left and top, or at the right in a right-to-left box or a
      // reversed flex row (not both), and at the bottom in a reversed flex column (a chat log). What passes the start edge is
      // never scrolled to while the box sits at its start.
      // shortcut: a vertical writing mode is read as horizontal; add it when a page in one is audited.
      const flex = /flex/.test(s.display), noX = C.scrollWidth <= C.clientWidth + 1, noY = C.scrollHeight <= C.clientHeight + 1;
      const fromLeft = (s.direction === "rtl") === (flex && s.flexDirection === "row-reverse"), fromTop = !(flex && s.flexDirection === "column-reverse");
      const atX = !C.scrollLeft, atY = !C.scrollTop;
      const cuts = { l: !skipX && (cx || (sx && (noX || (fromLeft && atX)))), r: !skipX && (cx || (sx && (noX || (!fromLeft && atX)))),
        t: !skipY && (cy || (sy && (noY || (fromTop && atY)))), b: !skipY && (cy || (sy && (noY || (!fromTop && atY)))) };
      const c = C.getBoundingClientRect();
      const edge = { l: c.left + parseFloat(s.borderLeftWidth), t: c.top + parseFloat(s.borderTopWidth), r: c.right - parseFloat(s.borderRightWidth), b: c.bottom - parseFloat(s.borderBottomWidth) };
      const outX = (cuts.l && r.left < edge.l - 1) || (cuts.r && r.right > edge.r + 1), outY = (cuts.t && r.top < edge.t - 1) || (cuts.b && r.bottom > edge.b + 1);
      // Past an edge this box scrolls to: the visitor can bring that part into view (the last chip of a row).
      skipX ||= sx && ((!cuts.l && r.left < edge.l - 1) || (!cuts.r && r.right > edge.r + 1));
      skipY ||= sy && ((!cuts.t && r.top < edge.t - 1) || (!cuts.b && r.bottom > edge.b + 1));
      if (!outX && !outY) continue;
      const slide = (k, sib) => {
        if (sib === k || sib.tagName !== k.tagName || cs(sib).position === "fixed") return false;
        const q = sib.getBoundingClientRect(), p = k.getBoundingClientRect();
        return q.width > 1 && q.height > 1 && ((outX && (q.right <= edge.l || q.left >= edge.r) && q.top < p.bottom && q.bottom > p.top) ||
          (outY && (q.bottom <= edge.t || q.top >= edge.b) && q.left < p.right && q.right > p.left));
      };
      if (path.some((k) => [...k.parentElement.children].some((sib) => slide(k, sib)))) return null;
      const w = Math.max(0, (cuts.r ? Math.min(r.right, edge.r) : r.right) - (cuts.l ? Math.max(r.left, edge.l) : r.left));
      const h = Math.max(0, (cuts.b ? Math.min(r.bottom, edge.b) : r.bottom) - (cuts.t ? Math.max(r.top, edge.t) : r.top));
      const shown = (w * h) / (r.width * r.height);
      // Fully cut is hidden (a closed panel), not cut; a sliver under 4 px is a rounding or border overlap.
      return shown > 0 && shown < 0.9 && Math.max(r.width - w, r.height - h) >= 4 ? { shown: +shown.toFixed(2), by: sel(C) } : null;
    }
    return null;
  };
  for (const el of tappables) {
    const s = cs(el);
    const r = el.getBoundingClientRect();
    const isButtonLike = el.tagName === "BUTTON" || el.getAttribute("role") === "button" || (el.tagName === "A" && rgba(s.backgroundColor)[3] > 0) || ["submit", "button"].includes(el.type);
    if (isButtonLike) {
      const look = `${Math.round(r.height)}px high, radius ${parseFloat(s.borderTopLeftRadius) >= 999 ? "full" : s.borderTopLeftRadius}, pad ${s.paddingLeft}, ${rgba(s.backgroundColor)[3] ? hex(rgba(s.backgroundColor)) : "no fill"}, ${s.fontSize}`;
      count(controlLooks, look);
      if (!lookExample.has(look)) lookExample.set(look, `"${text(el, 24) || el.getAttribute("aria-label") || ""}" ${sel(el)}`);
    }
    // A link inside running text is exempt (WCAG 2.5.8). An absolutely placed ::before/::after widens the hit
    // area. Its offsets count from the padding box of its containing block: the control itself when positioned,
    // else the nearest positioned ancestor (a "stretched link" whose ::after covers the whole card).
    const inSentence = el.tagName === "A" && !!el.closest("p");
    let box = { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
    for (const p of ["::before", "::after"].map((x) => cs(el, x)).filter((x) => x.content !== "none" && x.position === "absolute" && x.pointerEvents !== "none")) {
      let cb = el;
      if (s.position === "static" && s.transform === "none") {
        cb = el.parentElement;
        while (cb && cb !== document.body && cs(cb).position === "static" && cs(cb).transform === "none") cb = cb.parentElement;
        cb = cb || document.body;
      }
      const cr = cb.getBoundingClientRect(), c = cs(cb);
      const pad = { left: cr.left + parseFloat(c.borderLeftWidth), top: cr.top + parseFloat(c.borderTopWidth), right: cr.right - parseFloat(c.borderRightWidth), bottom: cr.bottom - parseFloat(c.borderBottomWidth) };
      const [L, T, R, B, PW, PH] = ["left", "top", "right", "bottom", "width", "height"].map((k) => parseFloat(p[k]));
      const x1 = !isNaN(L) ? pad.left + L : !isNaN(R) && !isNaN(PW) ? pad.right - R - PW : NaN;
      const x2 = !isNaN(R) ? pad.right - R : !isNaN(x1) && !isNaN(PW) ? x1 + PW : NaN;
      const y1 = !isNaN(T) ? pad.top + T : !isNaN(B) && !isNaN(PH) ? pad.bottom - B - PH : NaN;
      const y2 = !isNaN(B) ? pad.bottom - B : !isNaN(y1) && !isNaN(PH) ? y1 + PH : NaN;
      if ([x1, x2, y1, y2].some(isNaN)) continue;
      box = { left: Math.min(box.left, x1), top: Math.min(box.top, y1), right: Math.max(box.right, x2), bottom: Math.max(box.bottom, y2) };
    }
    const tw = box.right - box.left, th = box.bottom - box.top, under = tw < 24 || th < 24;
    const live = !el.matches(":disabled") && s.pointerEvents !== "none";
    if (live && el.matches(pointerTarget)) targetBoxes.push({ el, box, under: under && !inSentence });
    if (touchScreen && !inSentence && live) {
      targetsTotal++;
      if (tw < 44 || th < 44) {
        const entry = { where: sel(el), label: text(el, 24) || el.getAttribute("aria-label") || "", w: Math.round(tw), h: Math.round(th), belowAA: under };
        small.push(entry);
        if (under) undersized.push({ el, box, entry });
      }
    }
    const name = nameOf(el);
    if ((isButtonLike || /^(INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(el.tagName)) && r.width >= 8 && r.height >= 8) {
      const c = cutShare(el, r);
      if (c) cutControls.push({ where: sel(el), name: name.slice(0, 40), ...c });
    }
    if (!name && !["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName)) unnamed.push({ where: sel(el), tag: el.tagName.toLowerCase() });
    if (el.tagName === "A" && /^(click here|here|read more|more|learn more|details|link|энд дарна уу|дэлгэрэнгүй|цааш унших)$/i.test(name)) vague.push({ where: sel(el), text: name, href: el.getAttribute("href") });
  }
  // WCAG 2.5.8's spacing exception: a 24 CSS px circle centred on an undersized target's box must not reach another
  // target, nor the circle of another undersized target. `spacing: false` fails 2.5.8 unless one of its other
  // exceptions applies (an equivalent control on the page, a size the browser sets, a size that is essential).
  // A link in running text is exempt itself, and its circle does not count.
  const centre = (b) => [(b.left + b.right) / 2, (b.top + b.bottom) / 2];
  const reach = ([x, y], b) => Math.hypot(Math.max(b.left - x, 0, x - b.right), Math.max(b.top - y, 0, y - b.bottom));
  for (const u of undersized) {
    const c = centre(u.box);
    u.entry.spacing = !targetBoxes.some((t) => t.el !== u.el && (reach(c, t.box) < 12 || (t.under && Math.hypot(c[0] - centre(t.box)[0], c[1] - centre(t.box)[1]) < 24)));
  }

  // Headings: order, skipped levels, main heading count.
  // A heading with display: contents has no box to test: the nearest parent that has one says whether it is shown.
  const boxShown = (e) => !e || (cs(e).display === "contents" ? boxShown(e.parentElement) : e.checkVisibility?.() ?? !!e.getClientRects().length);
  const headEls = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6,[role=heading]")]
    .filter((h) => !h.closest('[inert], [aria-hidden="true"]') && cs(h).visibility === "visible" &&
      ((h.checkVisibility?.() ?? !!h.getClientRects().length) || (cs(h).display === "contents" && boxShown(h.parentElement))));
  const heads = headEls.map((h) => ({ level: +(h.getAttribute("aria-level") || h.tagName[1]) || 2, text: text(h, 50), size: cs(h).fontSize }));
  const skips = [];
  heads.forEach((h, i) => { if (i && h.level > heads[i - 1].level + 1) skips.push(`h${heads[i - 1].level} -> h${h.level} at "${h.text}"`); });

  // Forms: label coverage, placeholder-only fields, field purpose hints.
  // Fields outside any <form> are grouped as "(no form element)", whether or not the page also has forms.
  const isField = (x) => !["hidden", "submit", "button", "reset", "image"].includes(x.type) && visible(x);
  const loose = [...document.querySelectorAll("input, select, textarea")].filter((x) => !x.closest("form") && isField(x));
  const forms = [...document.querySelectorAll("form")].map((f) => [f, [...f.querySelectorAll("input, select, textarea")]]).concat(loose.length ? [[document.body, loose]] : []);
  const formReport = forms.map(([f, all]) => {
    const fields = all.filter(isField);
    const rows = fields.map((x) => {
      const lab = (x.id && document.querySelector(`label[for="${CSS.escape(x.id)}"]`)) || x.closest("label");
      const aria = x.getAttribute("aria-label") || (x.getAttribute("aria-labelledby") && document.getElementById(x.getAttribute("aria-labelledby").split(" ")[0])?.textContent);
      return {
        where: sel(x), type: x.type || x.tagName.toLowerCase(), name: x.name || "",
        // The label's own words, without the options of a select it wraps.
        label: lab ? (() => { const c = lab.cloneNode(true); c.querySelectorAll("input, select, textarea").forEach((n) => n.remove()); return c.textContent.replace(/\s+/g, " ").trim().slice(0, 40); })() : aria ? `(aria) ${String(aria).slice(0, 40)}` : "",
        placeholder: x.placeholder || "", required: x.required || x.getAttribute("aria-required") === "true",
        autocomplete: x.getAttribute("autocomplete") || "", inputmode: x.getAttribute("inputmode") || "",
        fontSize: cs(x).fontSize, height: Math.round(x.getBoundingClientRect().height),
      };
    });
    return {
      where: f === document.body ? "(no form element)" : sel(f), fields: rows.length,
      unlabelled: rows.filter((r) => !r.label).map((r) => r.where + (r.placeholder ? ` (placeholder only: "${r.placeholder}")` : "")),
      noAutocomplete: rows.filter((r) => ["email", "tel", "text"].includes(r.type) && !r.autocomplete).map((r) => r.name || r.where),
      under16px: rows.filter((r) => parseFloat(r.fontSize) < 16).map((r) => `${r.name || r.where} ${r.fontSize}`),
      requiredMarked: rows.filter((r) => r.required).length,
      submit: f === document.body ? [] : [...f.querySelectorAll('button, input[type=submit]')].filter(visible).map((b) => text(b, 30) || b.value),
      rows,
    };
  });

  // Pictures: alt text, reserved size, oversized files, files that did not load, and files drawn larger than they
  // hold (under three quarters of the drawn width times the device pixel ratio: soft on this screen). Pictures
  // served through a srcset with descriptors, or fitted by object-fit into a box of another shape, are left out
  // of the last one.
  const imgs = [...document.images].filter(visible);
  const address = (i) => i.currentSrc || i.getAttribute("src") || "";
  const box = (i) => i.getBoundingClientRect();
  const drawnWidth = (i) => box(i).width;
  // Not loaded: no pixels arrived for a picture that has a box (a 1 px tracking image has none worth the name).
  const broken = [...document.images].filter((i) => i.complete && !i.naturalWidth && address(i) && box(i).width > 1 && box(i).height > 1 && (i.checkVisibility?.() ?? true));
  // Not judged for sharpness, since the width its file is drawn at cannot be read off its box: a picture chosen
  // from a srcset with width or density descriptors (it reports its size already divided by the density), one with
  // padding, and one that object-fit scales by its own shape. Where the file and the box have the same shape (a
  // square thumbnail in a square box), contain and cover change nothing and the picture is judged. An SVG has no
  // pixels to run out of.
  const sameShape = (i) => { const r = box(i); return Math.abs(r.width * i.naturalHeight - r.height * i.naturalWidth) <= 0.02 * r.width * i.naturalHeight; };
  const fitted = (i) => { const fit = cs(i).objectFit; return fit !== "fill" && !(/^(contain|cover)$/.test(fit) && sameShape(i)); };
  const sets = (i) => [i.getAttribute("srcset"), ...[...(i.closest("picture")?.querySelectorAll("source[srcset]") || [])].map((s) => s.getAttribute("srcset"))].filter(Boolean);
  const judged = (i) => !/[1-9]/.test(cs(i).padding) && !fitted(i) && !sets(i).some((s) => /\s\d+(\.\d+)?[wx]\s*(,|$)/.test(s)) && !/\.svg([?#]|$)|^data:image\/svg/i.test(address(i));
  const blurry = imgs.filter((i) => i.naturalWidth && drawnWidth(i) > 120 && judged(i) && i.naturalWidth < 0.75 * drawnWidth(i) * devicePixelRatio);
  const images = {
    total: imgs.length,
    noAlt: imgs.filter((i) => !i.hasAttribute("alt")).map((i) => sel(i)).slice(0, 15),
    noAltTotal: imgs.filter((i) => !i.hasAttribute("alt")).length,
    noSize: imgs.filter((i) => !(i.getAttribute("width") && i.getAttribute("height")) && cs(i).aspectRatio === "auto").length,
    oversized: imgs.filter((i) => i.naturalWidth > 2.5 * i.getBoundingClientRect().width * devicePixelRatio && i.naturalWidth > 800).map((i) => `${sel(i)} ${i.naturalWidth}px drawn at ${Math.round(i.getBoundingClientRect().width)}px`).slice(0, 10),
    ratios: [...new Set(imgs.filter((i) => i.getBoundingClientRect().width > 120).map((i) => { const r = i.getBoundingClientRect(); return (r.width / r.height).toFixed(2); }))],
    broken: broken.map((i) => `${sel(i)} ${address(i).slice(0, 80)}`).slice(0, 10), brokenTotal: broken.length,
    blurry: blurry.map((i) => `${sel(i)} ${i.naturalWidth}px file drawn ${Math.round(drawnWidth(i))}px wide at ${devicePixelRatio}x`).slice(0, 10), blurryTotal: blurry.length,
  };

  // Text cut off by its own box (an ellipsis or a line clamp), and boxes in the page that scroll separately and
  // hide a good part of their content: not a text field or code block, not inside a fixed or sticky layer, and
  // not a pane that takes half the window.
  const clipped = [], scrollBoxes = [];
  for (const el of all) {
    const s = cs(el);
    const cut = (s.textOverflow === "ellipsis" && s.overflowX !== "visible" && el.scrollWidth > el.clientWidth + 1) ||
      (s.webkitLineClamp && s.webkitLineClamp !== "none" && el.scrollHeight > el.clientHeight + 1);
    if (cut && text(el)) clipped.push({ where: sel(el), text: text(el, 40) });
    if (!/auto|scroll/.test(s.overflowY) || el.scrollHeight <= el.clientHeight + Math.max(40, el.clientHeight / 4) || el.clientHeight <= 40 || /^(TEXTAREA|SELECT|PRE|CODE)$/.test(el.tagName)) continue;
    if (el.clientWidth * el.clientHeight >= (W * H) / 2) continue;
    let inLayer = false;
    for (let e = el; e && e !== document.body && !inLayer; e = e.parentElement) inLayer = /fixed|sticky/.test(cs(e).position);
    if (!inLayer) scrollBoxes.push({ where: sel(el), height: el.clientHeight, content: el.scrollHeight });
  }

  // Fixed bars, and sticky ones that stay on screen while scrolling: a top-sticky box that starts in the first
  // screen (a header under a promo bar sticks once you scroll), or a bottom-sticky box stuck at the bottom edge.
  // A sticky sidebar further down is left out. Only the part that fits the window counts, so a share is at most 1.
  const stuck = (s, r) => s.position === "fixed" || (s.position === "sticky" &&
    ((!isNaN(parseFloat(s.top)) && r.top >= 0 && r.top < H) || (!isNaN(parseFloat(s.bottom)) && Math.abs(H - r.bottom - parseFloat(s.bottom)) < 1)));
  const fixed = all.map((el) => [el, cs(el), el.getBoundingClientRect()]).filter(([, s, r]) => stuck(s, r)).map(([el, s, r]) => {
    const h = s.position === "sticky" ? Math.min(r.height, H) : Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0));
    const w = Math.max(0, Math.min(r.right, W) - Math.max(r.left, 0));
    return { where: sel(el), position: s.position, h: Math.round(h), share: +((h * w) / (W * H)).toFixed(2), pointerEvents: s.pointerEvents };
  }).filter((x) => x.h > 0);

  const navs = [...document.querySelectorAll("nav, [role=navigation]")].filter(visible).map((n) => ({ where: sel(n), items: n.querySelectorAll("a[href], button").length, current: !!n.querySelector("[aria-current]") }));
  // A page that says it was not found, whatever status it was served with (a "soft 404" is served as 200).
  // shortcut: English and Japanese wording in the title or a main heading that is shown; add a language when a
  // site in it is audited. A list with no results ("... could not be found") is not such a page.
  const lost = /\bnot found\b|^\s*404\b|\b(error|status)\s*404\b|\b404\s*(error|page)\b|ページ(が|は)見つかりません|お探しのページ/i;
  // The whole heading is read: the list above keeps only its first 50 characters.
  const said = [document.title.trim(), ...headEls.filter((h, i) => heads[i].level === 1).map((h) => text(h, 400))].find((t) => lost.test(t));
  // Quoted in the report: 80 characters that hold the wording.
  const from = said && said.length > 80 ? Math.max(0, said.search(lost) - 40) : 0;
  const notFound = said && (from ? "…" : "") + said.slice(from, from + 80);
  const meta = {
    url: location.href, width: W, height: H, title: document.title, lang: document.documentElement.lang || "",
    description: document.querySelector('meta[name="description"]')?.content || "",
    viewportMeta: document.querySelector('meta[name="viewport"]')?.content || "",
    pageHeight: document.documentElement.scrollHeight, scrollWidth: document.documentElement.scrollWidth,
    sideways: document.documentElement.scrollWidth > W + 1,
    ...(notFound ? { notFound } : {}),
    // null = unknown: no rule found, but some style sheets (other origins) could not be read.
    motionReduceRule: motionReduceRule || (unreadableSheets ? null : false),
    // A dark theme that follows the device setting. A theme switched by a class or a button does not show here.
    darkSchemeRule: darkSchemeRule || (unreadableSheets ? null : false),
  };

  return {
    meta, tokens,
    // body: the size that most of the page's text is set in, counted in characters.
    type: { textElements: textNodes, body: sorted(chars)[0]?.value ?? null, sizes: sorted(sizes).map((x) => ({ ...x, example: sizeExample.get(x.value) })), weights: sorted(weights), families: sorted(families), longLines: longLines.slice(0, 10), longLinesTotal: longLines.length, tightBody: tightBody.slice(0, 10), tightBodyTotal: tightBody.length },
    colour: { text: sorted(inks), surfaces: sorted(surfaces), lowContrast: lowContrast.sort((a, b) => a.ratio - b.ratio).slice(0, 25), lowContrastTotal: lowContrast.length, textOnImage, unknownContrast },
    shape: { radii: sorted(radii), controlLooks: sorted(controlLooks).map((x) => ({ ...x, example: lookExample.get(x.value) })) },
    // total: the targets measured, the denominator for the counts after it.
    targets: { checked: touchScreen, total: targetsTotal, small: small.slice(0, 25), smallTotal: small.length, belowAATotal: small.filter((x) => x.belowAA).length,
      spacingFailTotal: small.filter((x) => x.spacing === false).length },
    names: { unnamed: unnamed.slice(0, 15), unnamedTotal: unnamed.length, vagueLinks: vague.slice(0, 15), vagueLinksTotal: vague.length },
    headings: { h1: heads.filter((h) => h.level === 1).length, skips, outline: heads.slice(0, 40) },
    forms: formReport, images, fixed, navs,
    content: { clipped: clipped.slice(0, 15), clippedTotal: clipped.length, scrollBoxes: scrollBoxes.slice(0, 10), scrollBoxesTotal: scrollBoxes.length, cutControls: cutControls.slice(0, 15), cutControlsTotal: cutControls.length },
  };
}
