# UI/UX audit of www.gov.uk (2026-12-06)

## Scope

Collector captures at configured viewport widths of 1280, 390 px in Chromium. Narrow profiles use mobile emulation.

- https://www.gov.uk/ · 1280 px captured, 390 px captured

## Top fixes

No findings have been confirmed in the review.

## Candidates to verify

Use the evidence to reproduce each candidate and establish its effect on a task.

1. **Contrast** · medium · 1 text element below its contrast threshold at 390 CSS px. The lowest measured ratio is 3.91:1 for “Search GOV.UK” (required 4.5:1).  `contrast:home`
   - Where · https://www.gov.uk/ · div.gem-c-search.govuk-\!-display-none-print > div.gem-c-search__item-wrapper > div.gem-c-search__item.gem-c-search__submit-wrapper:nth-of-type(2) > button.gem-c-search__submit
   - Evidence · colour.lowContrast at 390 CSS px (older collector, recheck the rendered background) · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Confirm the effective foreground and background, then adjust either colour until the pair reaches the required ratio.
   - Basis · [accessibility.text-contrast-sufficient](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

2. **Tap targets** · medium · 50 targets below the 44 × 44 CSS px yardstick at 390 CSS px. 47 have a dimension below 24 CSS px.  `tap-targets:home`
   - Where · https://www.gov.uk/ · div#global-cookie-message > div.govuk-cookie-banner__message.govuk-width-container > div.js-confirmation-buttons.govuk-button-group:nth-of-type(2) > button.gem-c-button.govuk-button:nth-of-type(1) “Accept additional cookie” 360×40; div#global-cookie-message > div.govuk-cookie-banner__message.govuk-width-container > div.js-confirmation-buttons.govuk-button-group:nth-of-type(2) > button.gem-c-button.govuk-button:nth-of-type(2) “Reject additional cookie” 360×40; div#global-cookie-message > div.govuk-cookie-banner__message.govuk-width-container > div.js-confirmation-buttons.govuk-button-group:nth-of-type(2) > a.govuk-link “View cookies” 107×19; and 47 more
   - Evidence · targets.small at 390 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Check actual hit areas, spacing and applicable exceptions. Enlarge or separate controls that are difficult to activate.
   - Basis · [mobile.tap-target-size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

3. **Buttons** · low · 5 different button looks on one page. The default yardstick is 3 (main, secondary, text).  `button-looks:home`
   - Where · https://www.gov.uk/ · "Yes this page is useful" div.gem-c-feedback__prompt-question-answer > ul.gem-c-feedback__option-list > li.gem-c-feedback__option-list-item:nth-of-type(2) > button.govuk-button.gem-c-feedback__prompt-link (37px high, radius 0px, pad 10px, no fill, 16px); "Accept additional cookie" div#global-cookie-message > div.govuk-cookie-banner__message.govuk-width-container > div.js-confirmation-buttons.govuk-button-group:nth-of-type(2) > button.gem-c-button.govuk-button:nth-of-type(1) (38px high, radius 0px, pad 10px, #0f7a52, 19px); "Menu" button#super-navigation-menu-toggle (61px high, radius 0px, pad 0px, no fill, 16px); "Search GOV.UK" button#super-search-menu-toggle (61px high, radius 0px, pad 20px, no fill, 19px); and 1 more
   - Evidence · shape.controlLooks at 1280 CSS px · [home-390.png](shots/home-390.png) · [home-1280.png](shots/home-1280.png)
   - Fix · Compare buttons that have the same role, size and state, then consolidate unintended variants.
   - Basis · [system.button-looks](https://ux-audit.com/ui-audit/)

## Passed

No check was recorded as passed.

## Not tested

- Interaction states and complete journeys: keyboard operation, form errors, checkout and screen readers.
- Contrast over images or other backgrounds that the collector cannot resolve. Check these in the rendered view.
- Real-user performance and responsiveness to input. Load measurements are individual lab samples.
- Usability with representative users and effects on conversion.
