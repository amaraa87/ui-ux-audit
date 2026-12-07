# UI/UX audit of www.theguardian.com (2026-12-06)

## Scope

Collector captures at configured viewport widths of 1280, 390 px in Chromium. Narrow profiles use mobile emulation.

- https://www.theguardian.com/international · 1280 px captured, 390 px captured

## Top fixes

No findings have been confirmed in the review.

## Candidates to verify

Use the evidence to reproduce each candidate and establish its effect on a task.

1. **Contrast** · medium · 25 text elements below its contrast threshold at 1280 CSS px. The lowest measured ratio is 1.08:1 for “‘You choose a side – darkness ” (required 3:1).  `contrast:international`
   - Where · https://www.theguardian.com/international · div.dcr-15mmvml:nth-of-type(2) > div.dcr-79elbk:nth-of-type(1) > h3.card-headline.dcr-1jtgk98 > span.show-underline.headline-text; div.dcr-148rru0:nth-of-type(2) > div.dcr-79elbk > h3.card-headline.dcr-16o0wyb > span.show-underline.headline-text; div.dcr-148rru0:nth-of-type(2) > div.dcr-79elbk > h3.card-headline.dcr-16o0wyb > span.show-underline.headline-text; and 22 more
   - Evidence · colour.lowContrast at 1280 CSS px (older collector, recheck the rendered background) · [international-390.png](shots/international-390.png) · [international-1280.png](shots/international-1280.png)
   - Fix · Confirm the effective foreground and background, then adjust either colour until the pair reaches the required ratio.
   - Basis · [accessibility.text-contrast-sufficient](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

2. **Tap targets** · medium · 84 targets below the 44 × 44 CSS px yardstick at 390 CSS px. 22 have a dimension below 24 CSS px.  `tap-targets:international`
   - Where · https://www.theguardian.com/international · nav.dcr-lypmm > div.dcr-1qwi0bi:nth-of-type(1) > div.dcr-1abk4gn > button.dcr-y0z16u “Int” 27×24; a#navigation “News” 47×34; div.dcr-1ol5284:nth-of-type(3) > ul.dcr-13jzq1 > li.dcr-1bet492:nth-of-type(2) > a.dcr-1lb40gj “Opinion” 73×34; and 81 more
   - Evidence · targets.small at 390 CSS px · [international-390.png](shots/international-390.png) · [international-1280.png](shots/international-1280.png)
   - Fix · Check actual hit areas, spacing and applicable exceptions. Enlarge or separate controls that are difficult to activate.
   - Basis · [mobile.tap-target-size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

3. **Headings** · medium · 0 main headings (h1). Review whether the outline reflects the visible structure.  `headings:international`
   - Where · https://www.theguardian.com/international · h1-h6
   - Evidence · headings.h1, headings.skips · [international-390.png](shots/international-390.png) · [international-1280.png](shots/international-1280.png)
   - Fix · Mark the page's main title as h1.
   - Basis · [accessibility.page-titles-and-heading-order](https://www.w3.org/WAI/tutorials/page-structure/headings/)

4. **Names** · medium · 3 controls with no name detected by the scan.  `unnamed-controls:international`
   - Where · https://www.theguardian.com/international · video#video-collection-6-standard-6; div.dcr-l97w7y > div.dcr-179wty7 > div.controls-container.dcr-1b9w9mp > button.play-pause-icon.dcr-19641bk; video#video-collection-18-feature-0
   - Evidence · names.unnamed at 1280 CSS px · [international-390.png](shots/international-390.png) · [international-1280.png](shots/international-1280.png)
   - Fix · Verify the computed accessible name. Where missing, provide visible text or a name that describes the control.
   - Basis · [accessibility.controls-and-fields-have-names](https://baymard.com/research-articles/names-accessibility)

5. **Links** · medium · 1 link saying only "Learn more" or similar. Check whether their surrounding context identifies the destination.  `vague-links:international`
   - Where · https://www.theguardian.com/international · section.dcr-sy35mr:nth-of-type(2) > div.dcr-5rfkd6 > div.dcr-n69vb5 > a.dcr-1hmjp3l → https://www.theguardian.com/info/2024/feb/28/what-is-the-deeply-read-list
   - Evidence · names.vagueLinks · [international-390.png](shots/international-390.png) · [international-1280.png](shots/international-1280.png)
   - Fix · Name the destination: "Read the delivery terms", not "Read more".
   - Basis · [accessibility.link-text-names-destination](https://baymard.com/research-articles/links-accessibility)

6. **Mobile** · medium · A fixed or sticky layer’s box occupies 100% of the 390 CSS px viewport.  `fixed-bars:international`
   - Where · https://www.theguardian.com/international · div#sp_message_container_1533645
   - Evidence · fixed at 390 CSS px · [international-390.png](shots/international-390.png) · [international-1280.png](shots/international-1280.png)
   - Fix · Reproduce with the layer open. Check whether it hides essential content, the primary action or keyboard focus before changing it.
   - Basis · [mobile.fixed-bars-leave-room](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)

7. **Type** · low · 8 font sizes on the page (15px; 17px; 20px; 14px; 12px; 24px; 28px; 34px). The default review threshold is 6.  `type-sizes:international`
   - Where · https://www.theguardian.com/international
   - Evidence · type.sizes at 1280 CSS px · [international-390.png](shots/international-390.png) · [international-1280.png](shots/international-1280.png)
   - Fix · Compare equivalent text roles against the documented scale and consolidate unintended variants.
   - Basis · [visual.few-type-styles](https://design-system.service.gov.uk/styles/type-scale/)

8. **Colour** · low · 18 text colours (#121212; #ffffff; #707070; #c70000; #866d50; #333333; and 12 more). The default yardstick is 3 plus white on dark.  `text-colours:international`
   - Where · https://www.theguardian.com/international
   - Evidence · colour.text at 1280 CSS px · [international-390.png](shots/international-390.png) · [international-1280.png](shots/international-1280.png)
   - Fix · Merge near-identical greys into primary, secondary and muted text colours.
   - Basis · [system.text-colours](https://ux-audit.com/ui-audit/)

9. **Shape** · low · 6 corner radii (50%; 40px; 100%; 12px; 36px; 44px). The default review threshold is 3.  `radii:international`
   - Where · https://www.theguardian.com/international
   - Evidence · shape.radii at 1280 CSS px · [international-390.png](shots/international-390.png) · [international-1280.png](shots/international-1280.png)
   - Fix · Compare the radii of equivalent components with their documented variants.
   - Basis · [system.radii](https://ux-audit.com/ui-audit/)

10. **Buttons** · low · 9 different button looks on one page. The default yardstick is 3 (main, secondary, text).  `button-looks:international`
   - Where · https://www.theguardian.com/international · "Opinion" div.dcr-1ol5284:nth-of-type(3) > ul.dcr-13jzq1 > li.dcr-1bet492:nth-of-type(2) > a.dcr-1lb40gj (52px high, radius 0px, pad 6px, #052962, 24px); "News" a#navigation (52px high, radius 0px, pad 0px, #052962, 24px); "Move highlight stories forwards" div.dcr-1c6gnzc > span.dcr-qda0hp > div.dcr-vbq6c6 > button.dcr-1qr4kco (36px high, radius 36px, pad 0px, #052962, 17px); "Int" nav.dcr-lypmm > div.dcr-1qwi0bi:nth-of-type(1) > div.dcr-1abk4gn > button.dcr-y0z16u (28px high, radius 0px, pad 0px, no fill, 17px); and 5 more
   - Evidence · shape.controlLooks at 1280 CSS px · [international-390.png](shots/international-390.png) · [international-1280.png](shots/international-1280.png)
   - Fix · Compare buttons that have the same role, size and state, then consolidate unintended variants.
   - Basis · [system.button-looks](https://ux-audit.com/ui-audit/)

## Passed

No check was recorded as passed.

## Not tested

- Interaction states and complete journeys: keyboard operation, form errors, checkout and screen readers.
- Contrast over images or other backgrounds that the collector cannot resolve. Check these in the rendered view.
- Real-user performance and responsiveness to input. Load measurements are individual lab samples.
- Usability with representative users and effects on conversion.
