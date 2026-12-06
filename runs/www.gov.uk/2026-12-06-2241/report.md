# UI/UX audit: www.gov.uk (2026-12-06)
Pages: https://www.gov.uk/ (status 200) at 1280 and 390 px. Read-only: no forms sent, no accounts made, robots.txt respected.

Draft: measured findings only. Judgement findings (J01 ...) are added when Claude runs the skill on this folder.

## Top fixes

1. [high] Tap targets: 50 controls smaller than 44 px at 390 px, 47 of them under 24 px (the WCAG AA floor). The yardstick is 44 px.  `tap-targets:home`
   Where: div#global-cookie-message > div.govuk-cookie-banner__message.govuk-width-container > div.js-confirmation-buttons.govuk-button-group:nth-of-type(2) > button.gem-c-button.govuk-button:nth-of-type(1) "Accept additional cookie" 360x40; div#global-cookie-message > div.govuk-cookie-banner__message.govuk-width-container > div.js-confirmation-buttons.govuk-button-group:nth-of-type(2) > button.gem-c-button.govuk-button:nth-of-type(2) "Reject additional cookie" 360x40; div#global-cookie-message > div.govuk-cookie-banner__message.govuk-width-container > div.js-confirmation-buttons.govuk-button-group:nth-of-type(2) > a.govuk-link "View cookies" 107x19; and 22 more
   Evidence: targets.small at 390 px; shots/home-390.png, shots/home-1280.png
   Rule: mobile.tap-target-size, https://baymard.com/research-articles/mobile-commerce-design
   Fix: Give each link and button at least 44 x 44 px of hit area with padding or a larger ::before, starting with the smallest.

2. [medium] Contrast: 1 piece of text under the standard; the faintest is #1d70b8 on #d2e2f1 at 3.91:1 (13.3333px, "Search GOV.UK"). WCAG 2.2 asks 4.5:1.  `contrast:home`
   Where: div.gem-c-search.govuk-\!-display-none-print > div.gem-c-search__item-wrapper > div.gem-c-search__item.gem-c-search__submit-wrapper:nth-of-type(2) > button.gem-c-search__submit
   Evidence: colour.lowContrast at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: accessibility.text-contrast-sufficient, https://baymard.com/research-articles/european-accessibility-act-2025
   Fix: Darken #1d70b8 (or lighten its background) until it reaches 4.5:1 against #d2e2f1.

3. [medium] Type: 6 font sizes on the page (19px; 16px; 36px; 24px; 55px; 13.3px). The site's tokens define 4.  `type-sizes:home`
   Where: https://www.gov.uk/
   Evidence: type.sizes at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: system.type-sizes, https://designsystem.digital.gov/components/typography/
   Fix: Map each size to the nearest step of one type scale and drop the in-between sizes.

4. [medium] Buttons: 5 different button looks on one page. The default yardstick is 3 (main, secondary, text).  `button-looks:home`
   Where: "Yes this page is useful" div.gem-c-feedback__prompt-question-answer > ul.gem-c-feedback__option-list > li.gem-c-feedback__option-list-item:nth-of-type(2) > button.govuk-button.gem-c-feedback__prompt-link (37px high, radius 0px, pad 10px, no fill, 16px); "Accept additional cookie" div#global-cookie-message > div.govuk-cookie-banner__message.govuk-width-container > div.js-confirmation-buttons.govuk-button-group:nth-of-type(2) > button.gem-c-button.govuk-button:nth-of-type(1) (38px high, radius 0px, pad 10px, #0f7a52, 19px); "Menu" button#super-navigation-menu-toggle (61px high, radius 0px, pad 0px, no fill, 16px); "Search GOV.UK" button#super-search-menu-toggle (61px high, radius 0px, pad 20px, no fill, 19px); and 1 more
   Evidence: shape.controlLooks at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: system.button-looks, https://ux-audit.com/ui-audit/
   Fix: Make every button one of three components with fixed height, radius and padding.

## Passed

Measured and passed: sideways, headings, form-labels, field-font, autocomplete, img-alt, unnamed-controls, vague-links, tiny-text, font-weights, typefaces, text-colours, radii, fixed-bars, slow-paint, layout-shift, console-errors, page-language, line-length, line-height.

## Not tested

Anything that needs a form send, a sign-in, a purchase or a search (error messages, checkout, accounts). Keyboard focus and screen-reader order (needs a person or a scripted keyboard pass). Judgement rules: menu wording, offer on the first screen, trust, content; Claude adds these when the skill runs.
