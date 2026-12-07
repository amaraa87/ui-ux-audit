# UI/UX audit of basecamp.com (2026-12-06)

## Scope

Collector captures at configured viewport widths of 1280, 390 px in Chromium. Narrow profiles use mobile emulation.

- https://basecamp.com/ · 1280 px captured, 390 px captured

## Top fixes

No findings have been confirmed in the review.

## Candidates to verify

Use the evidence to reproduce each candidate and establish its effect on a task.

1. **Tap targets** · medium · 62 targets below the 44 × 44 CSS px yardstick at 390 CSS px. 39 have a dimension below 24 CSS px.  `tap-targets:home`
   - Where · https://basecamp.com/ · div.nav__container > div.nav__content > div.nav__logo:nth-of-type(1) > a “Basecamp” 40×33; div.nav__container > div.nav__content > div.nav__actions:nth-of-type(2) > button.menu-toggle “Menu” 36×36; main#main-content > div.site > nav.hero-nav.hero-nav--large-thumbnail > button.hero__tour-button.modal-trigger “Take a 3-minute tour See” 191×38; and 59 more
   - Evidence · targets.small at 390 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Check actual hit areas, spacing and applicable exceptions. Enlarge or separate controls that are difficult to activate.
   - Basis · [mobile.tap-target-size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

2. **Forms** · medium · 1 field with text under 16 px at 390 CSS px. Check readability and focus zoom on the target devices.  `field-font:home`
   - Where · https://basecamp.com/ · EMAIL 11.25px
   - Evidence · forms[].under16px at 390 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Set input, select and textarea font-size to 16 px on phones.
   - Basis · [content.readable-font-size](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)

3. **Type** · medium · 116 text elements under 12 CSS px at 390 CSS px (11.3px; 10px; 8.8px; and 2 more). Check whether essential text is legible.  `tiny-text:home`
   - Where · https://basecamp.com/ · 11.3px; 10px; 8.8px; and 2 more
   - Evidence · type.sizes at 390 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Raise the smallest text to 12 px or more; body text to 16 px.
   - Basis · [content.readable-font-size](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)

4. **Reading** · medium · 1 paragraph estimated at over 80 characters per line (longest listed 82). The yardstick is 45 to 75.  `line-length:home`
   - Where · https://basecamp.com/ · body > footer.footer > div.footer__header:nth-of-type(1) > p
   - Evidence · type.longLines at 1280 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Cap the text column at about 65ch.
   - Basis · [content.line-length-readable](https://baymard.com/research-articles/line-length-readability)

5. **Forms** · low · 1 possible personal-information field without an explicit autocomplete token.  `autocomplete:home`
   - Where · https://basecamp.com/ · EMAIL
   - Evidence · forms[].rows autocomplete · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Confirm each field’s purpose and set the corresponding autocomplete token when applicable.
   - Basis · [accessibility.fields-declare-their-purpose](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html)

6. **Type** · low · 11 font sizes on the page (15.3px; 17px; 13.6px; 11.9px; 20.4px; 37.4px; 11.6px; 24.5px; and 3 more). The default review threshold is 6.  `type-sizes:home`
   - Where · https://basecamp.com/
   - Evidence · type.sizes at 1280 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Compare equivalent text roles against the documented scale and consolidate unintended variants.
   - Basis · [visual.few-type-styles](https://design-system.service.gov.uk/styles/type-scale/)

7. **Type** · low · 4 font weights (400; 500; 600; 800). The default yardstick is 2 to 3.  `font-weights:home`
   - Where · https://basecamp.com/
   - Evidence · type.weights at 1280 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Keep regular, one strong weight, and at most one more.
   - Basis · [visual.few-type-styles](https://design-system.service.gov.uk/styles/type-scale/)

8. **Buttons** · low · 11 different button looks on one page. The default yardstick is 3 (main, secondary, text).  `button-looks:home`
   - Where · https://basecamp.com/ · "Basecamp 5 is here" div.footer__links:nth-of-type(3) > ul > li:nth-of-type(1) > a (32px high, radius 0px, pad 10.7236px, #1476f5, 15.3194px); "Try Basecamp free" div.site > div.hero-grid.hero-grid--ready:nth-of-type(1) > div.hero__more:nth-of-type(3) > a.button.button--glow:nth-of-type(1) (44px high, radius 0px, pad 18.7238px, #117af3, 17.0216px); "Breakfast with Basecamp: Chicago" button#breakfast (597px high, radius 0px, pad 0px, no fill, 27.2346px); "Meet Eron, our Head of Technical Ops" button#eron (291px high, radius 0px, pad 0px, no fill, 27.2346px); and 7 more
   - Evidence · shape.controlLooks at 1280 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Compare buttons that have the same role, size and state, then consolidate unintended variants.
   - Basis · [system.button-looks](https://ux-audit.com/ui-audit/)

9. **Reading** · low · 2 long paragraphs with line height under 1.4 (tightest listed 1.3). The yardstick is 1.4 to 1.6.  `line-height:home`
   - Where · https://basecamp.com/ · div.watch__card.card > div.headline:nth-of-type(1) > div.headline__article:nth-of-type(2) > p; body > footer.footer > div.footer__header:nth-of-type(1) > p
   - Evidence · type.tightBody at 1280 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Set body line-height to 1.5.
   - Basis · [system.line-height](https://designsystem.digital.gov/components/typography/)

## Passed

No check was recorded as passed.

## Not tested

- Interaction states and complete journeys: keyboard operation, form errors, checkout and screen readers.
- Contrast over images or other backgrounds that the collector cannot resolve. Check these in the rendered view.
- Real-user performance and responsiveness to input. Load measurements are individual lab samples.
- Usability with representative users and effects on conversion.
