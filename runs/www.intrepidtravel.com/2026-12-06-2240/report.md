# UI/UX audit of www.intrepidtravel.com (2026-12-06)

## Scope

Collector captures at configured viewport widths of 1280, 390 px in Chromium. Narrow profiles use mobile emulation.

- https://www.intrepidtravel.com/en · 1280 px captured, 390 px captured

## Top fixes

No findings have been confirmed in the review.

## Candidates to verify

Use the evidence to reproduce each candidate and establish its effect on a task.

1. **Contrast** · medium · 7 text elements below its contrast threshold at 1280 CSS px. The lowest measured ratio is 1:1 for “Last minute deals” (required 3:1).  `contrast:en`
   - Where · https://www.intrepidtravel.com/en · div.pnx-height--100 > div.banner-overlay__wrap > div.banner-overlay__container > h2.pnx-font-weight--medium.banner-overlay__title; div.pnx-card__image-inner > div.pnx-card__image-media > div.pnx-card__image--overlay:nth-of-type(3) > div.pnx-heading-3.pnx-color--primary-white; div.pnx-card__image-inner > div.pnx-card__image-media > div.pnx-card__image--overlay:nth-of-type(3) > div.pnx-heading-3.pnx-color--primary-white; and 4 more
   - Evidence · colour.lowContrast at 1280 CSS px (older collector, recheck the rendered background) · [en-390.png](shots/en-390.png) · [en-1280.png](shots/en-1280.png)
   - Fix · Confirm the effective foreground and background, then adjust either colour until the pair reaches the required ratio.
   - Basis · [accessibility.text-contrast-sufficient](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

2. **Tap targets** · medium · 60 targets below the 44 × 44 CSS px yardstick at 390 CSS px. 30 have a dimension below 24 CSS px.  `tap-targets:en`
   - Where · https://www.intrepidtravel.com/en · nav.pnx-header-bar__container-left > ul.pnx-header-bar__navigation > li.pnx-header-bar__navigation_logo.pnx-margin-left--1:nth-of-type(1) > a.pnx-text-link “” 88×19; div.find-trip__autocomplete:nth-of-type(1) > div.autocomplete.pnx-margin-right--0 > label.autocomplete__input-wrapper > input.autocomplete__input “Search for a Destination, Trip name or Tour code” 340×30; div.find-trip__date-filter.pnx-display--inline-flex:nth-of-type(2) > div.pnx-width--100.pnx-padding-x--xs > div.pnx-date-range-picker.calendar-date-range-filter__picker > button.pnx-date-range-picker__trigger.pnx-date-range-picker__trigger--no-border “Travel dates” 322×40; and 57 more
   - Evidence · targets.small at 390 CSS px · [en-390.png](shots/en-390.png) · [en-1280.png](shots/en-1280.png)
   - Fix · Check actual hit areas, spacing and applicable exceptions. Enlarge or separate controls that are difficult to activate.
   - Basis · [mobile.tap-target-size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

3. **Type** · medium · 1 text element under 12 CSS px at 390 CSS px (10.8px). Check whether essential text is legible.  `tiny-text:en`
   - Where · https://www.intrepidtravel.com/en · 10.8px
   - Evidence · type.sizes at 390 CSS px · [en-390.png](shots/en-390.png) · [en-1280.png](shots/en-1280.png)
   - Fix · Raise the smallest text to 12 px or more; body text to 16 px.
   - Basis · [content.readable-font-size](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)

4. **Mobile** · medium · A fixed or sticky layer’s box occupies 41% of the 390 CSS px viewport.  `fixed-bars:en`
   - Where · https://www.intrepidtravel.com/en · div#onetrust-banner-sdk
   - Evidence · fixed at 390 CSS px · [en-390.png](shots/en-390.png) · [en-1280.png](shots/en-1280.png)
   - Fix · Reproduce with the layer open. Check whether it hides essential content, the primary action or keyboard focus before changing it.
   - Basis · [mobile.fixed-bars-leave-room](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)

5. **Forms** · low · 1 possible personal-information field without an explicit autocomplete token.  `autocomplete:en`
   - Where · https://www.intrepidtravel.com/en · email
   - Evidence · forms[].rows autocomplete · [en-390.png](shots/en-390.png) · [en-1280.png](shots/en-1280.png)
   - Fix · Confirm each field’s purpose and set the corresponding autocomplete token when applicable.
   - Basis · [accessibility.fields-declare-their-purpose](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html)

6. **Type** · low · 10 font sizes on the page (13px; 15px; 12px; 20px; 16px; 28px; 72px; 16.7px; and 2 more). The default review threshold is 6.  `type-sizes:en`
   - Where · https://www.intrepidtravel.com/en
   - Evidence · type.sizes at 1280 CSS px · [en-390.png](shots/en-390.png) · [en-1280.png](shots/en-1280.png)
   - Fix · Compare equivalent text roles against the documented scale and consolidate unintended variants.
   - Basis · [visual.few-type-styles](https://design-system.service.gov.uk/styles/type-scale/)

7. **Type** · low · 4 font weights (400; 600; 500; 700). The default yardstick is 2 to 3.  `font-weights:en`
   - Where · https://www.intrepidtravel.com/en
   - Evidence · type.weights at 1280 CSS px · [en-390.png](shots/en-390.png) · [en-1280.png](shots/en-1280.png)
   - Fix · Keep regular, one strong weight, and at most one more.
   - Basis · [visual.few-type-styles](https://design-system.service.gov.uk/styles/type-scale/)

8. **Colour** · low · 6 text colours (#000000; #ffffff; #757575; #efefef; #d8343d; #0042e5). The default yardstick is 3 plus white on dark.  `text-colours:en`
   - Where · https://www.intrepidtravel.com/en
   - Evidence · colour.text at 1280 CSS px · [en-390.png](shots/en-390.png) · [en-1280.png](shots/en-1280.png)
   - Fix · Merge near-identical greys into primary, secondary and muted text colours.
   - Basis · [system.text-colours](https://ux-audit.com/ui-audit/)

9. **Shape** · low · 8 corner radii (100px; 16px; 8px; 4px; 80px; 32px; and 2 more). The default review threshold is 3.  `radii:en`
   - Where · https://www.intrepidtravel.com/en
   - Evidence · shape.radii at 1280 CSS px · [en-390.png](shots/en-390.png) · [en-1280.png](shots/en-1280.png)
   - Fix · Compare the radii of equivalent components with their documented variants.
   - Basis · [system.radii](https://ux-audit.com/ui-audit/)

10. **Buttons** · low · 14 different button looks on one page. The default yardstick is 3 (main, secondary, text).  `button-looks:en`
   - Where · https://www.intrepidtravel.com/en · "Japan" div.popular-destination-card > a > div.popular-destination-card__button > button.pnx-button.pnx-button--round (46px high, radius 100px, pad 24px, #ffffff, 15px); "Destinations" a#pnx-header-bar__navigation-link-0 (63px high, radius 0px, pad 0px, no fill, 16px); "Only Intrepid experience" div.pnx-tabs__tab-content > div.pnx-tabs__tab-items > div.pnx-tabs__tab:nth-of-type(1) > button.pnx-tabs__button.pnx-is-active (48px high, radius 4px, pad 0px, no fill, 20px); "Explore trips" div.pnx-height--100 > div.banner-overlay__wrap > div.banner-overlay__container > a.pnx-button.pnx-button--special (46px high, radius 100px, pad 24px, #eb0000, 15px); and 10 more
   - Evidence · shape.controlLooks at 1280 CSS px · [en-390.png](shots/en-390.png) · [en-1280.png](shots/en-1280.png)
   - Fix · Compare buttons that have the same role, size and state, then consolidate unintended variants.
   - Basis · [system.button-looks](https://ux-audit.com/ui-audit/)

## Passed

No check was recorded as passed.

## Not tested

- Interaction states and complete journeys: keyboard operation, form errors, checkout and screen readers.
- Contrast over images or other backgrounds that the collector cannot resolve. Check these in the rendered view.
- Real-user performance and responsiveness to input. Load measurements are individual lab samples.
- Usability with representative users and effects on conversion.
