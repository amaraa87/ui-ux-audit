# UI/UX audit of www.allbirds.com (2026-12-06)

## Scope

Collector captures at configured viewport widths of 1280, 390 px in Chromium. Narrow profiles use mobile emulation.

- https://www.allbirds.com/ · 1280 px captured, 390 px captured

## Top fixes

No findings have been confirmed in the review.

## Candidates to verify

Use the evidence to reproduce each candidate and establish its effect on a task.

1. **Contrast** · medium · 13 text elements below its contrast threshold at 1280 CSS px. The lowest measured ratio is 1:1 for “SIGN UP” (required 4.5:1).  `contrast:home`
   - Where · https://www.allbirds.com/ · form#contact_form > div.relative.flex > button.btn.btn-outline; ul.swiper-wrapper.relative > li.swiper-slide.text-white > div.pointer-events-none.absolute > p.z-content.relative; ul.swiper-wrapper.relative > li.swiper-slide.text-white > div.pointer-events-none.absolute > h1.z-content.relative; and 10 more
   - Evidence · colour.lowContrast at 1280 CSS px (older collector, recheck the rendered background) · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Confirm the effective foreground and background, then adjust either colour until the pair reaches the required ratio.
   - Basis · [accessibility.text-contrast-sufficient](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

2. **Tap targets** · medium · 35 targets below the 44 × 44 CSS px yardstick at 390 CSS px. 4 have a dimension below 24 CSS px.  `tap-targets:home`
   - Where · https://www.allbirds.com/ · section#shopify-section-sections--16476871000144__global-banner > div.relative > div.swiper.text-white > button.swiper-prev-button.z-content:nth-of-type(1) “” 24×24; section#shopify-section-sections--16476871000144__global-banner > div.relative > div.swiper.text-white > button.swiper-next-button.z-content:nth-of-type(2) “” 24×24; div.absolute.top-5:nth-of-type(1) > div.relative.flex:nth-of-type(1) > div.flex.items-center:nth-of-type(1) > button.relative.inline-flex “Open main menu” 24×24; and 32 more
   - Evidence · targets.small at 390 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Check actual hit areas, spacing and applicable exceptions. Enlarge or separate controls that are difficult to activate.
   - Basis · [mobile.tap-target-size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

3. **Forms** · medium · 1 field without a label detected by the scan, 1 of them with only placeholder text that disappears on typing. Check visible labels and accessible names.  `form-labels:home`
   - Where · https://www.allbirds.com/ · input#Email (placeholder only: "Email Address")
   - Evidence · forms[].unlabelled at 1280 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Add a visible <label for> above each field; keep the placeholder only as an example.
   - Basis · [forms.label-stays-visible](https://baymard.com/research-articles/mobile-forms-avoid-inline-labels)

4. **Names** · medium · 2 controls with no name detected by the scan.  `unnamed-controls:home`
   - Where · https://www.allbirds.com/ · section#shopify-section-sections--16476871000144__global-banner > div.relative > div.swiper.text-white > button.swiper-prev-button.z-content:nth-of-type(1); section#shopify-section-sections--16476871000144__global-banner > div.relative > div.swiper.text-white > button.swiper-next-button.z-content:nth-of-type(2)
   - Evidence · names.unnamed at 1280 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Verify the computed accessible name. Where missing, provide visible text or a name that describes the control.
   - Basis · [accessibility.controls-and-fields-have-names](https://baymard.com/research-articles/names-accessibility)

5. **Type** · medium · 6 text elements under 12 CSS px at 390 CSS px (10px). Check whether essential text is legible.  `tiny-text:home`
   - Where · https://www.allbirds.com/ · 10px
   - Evidence · type.sizes at 390 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Raise the smallest text to 12 px or more; body text to 16 px.
   - Basis · [content.readable-font-size](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)

6. **Mobile** · medium · A fixed or sticky layer’s box occupies 100% of the 390 CSS px viewport.  `fixed-bars:home`
   - Where · https://www.allbirds.com/ · div#shopify-section-sections--16476870967376__geofencing > div.section-sections--16476870967376__geofencing > div.fixed.inset-0
   - Evidence · fixed at 390 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Reproduce with the layer open. Check whether it hides essential content, the primary action or keyboard focus before changing it.
   - Basis · [mobile.fixed-bars-leave-room](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)

7. **Forms** · low · 1 possible personal-information field without an explicit autocomplete token.  `autocomplete:home`
   - Where · https://www.allbirds.com/ · contact[email]
   - Evidence · forms[].rows autocomplete · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Confirm each field’s purpose and set the corresponding autocomplete token when applicable.
   - Basis · [accessibility.fields-declare-their-purpose](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html)

8. **Type** · low · 3 typefaces (Geograph; Akkurat Mono; Self Modern). The default yardstick is 1, at most 2.  `typefaces:home`
   - Where · https://www.allbirds.com/
   - Evidence · type.families at 1280 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Use one family for text and at most one for headings.
   - Basis · [visual.few-type-styles](https://design-system.service.gov.uk/styles/type-scale/)

9. **Shape** · low · 5 corner radii (full; 16px; 24px; 12px; 8px). The default review threshold is 3.  `radii:home`
   - Where · https://www.allbirds.com/
   - Evidence · shape.radii at 1280 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Compare the radii of equivalent components with their documented variants.
   - Basis · [system.radii](https://ux-audit.com/ui-audit/)

10. **Buttons** · low · 9 different button looks on one page. The default yardstick is 3 (main, secondary, text).  `button-looks:home`
   - Where · https://www.allbirds.com/ · "MEN" div.relative.hidden:nth-of-type(2) > div.flex.w-full > div.flex.flex-1:nth-of-type(2) > button.cursor-pointer.items-center:nth-of-type(1) (16px high, radius 0px, pad 0px, no fill, 12px); "" section#shopify-section-sections--16476871000144__global-banner > div.relative > div.swiper.text-white > button.swiper-prev-button.z-content:nth-of-type(1) (24px high, radius 0px, pad 0px, no fill, 16px); "QUICK ADD" div.group.relative > div.ab-qa-home-info.mt-auto:nth-of-type(3) > div.ab-qa-row.flex > button.ab-qa-link (24px high, radius 0px, pad 0px, no fill, 12px); "SHOP MEN" li.swiper-slide.text-white > div.pointer-events-none.absolute > div.z-content.pointer-events-auto > a.btn.btn-primary:nth-of-type(1) (33px high, radius full, pad 16px, #ffffff, 12px); and 5 more
   - Evidence · shape.controlLooks at 1280 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Compare buttons that have the same role, size and state, then consolidate unintended variants.
   - Basis · [system.button-looks](https://ux-audit.com/ui-audit/)

11. **Reliability** · low · 2 console errors during capture.  `console-errors:home`
   - Where · https://www.allbirds.com/
   - Evidence · Failed to load resource: the server responded with a status of 403 (); Framing 'https://shop.app/' violates the following Content Security Policy direc · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Reproduce the error and check whether it affects a visitor task.
   - Basis · [performance.works-when-extras-fail](https://baymard.com/research-articles/bugs-and-user-experience)

## Passed

No check was recorded as passed.

## Not tested

- Interaction states and complete journeys: keyboard operation, form errors, checkout and screen readers.
- Contrast over images or other backgrounds that the collector cannot resolve. Check these in the rendered view.
- Real-user performance and responsiveness to input. Load measurements are individual lab samples.
- Usability with representative users and effects on conversion.
