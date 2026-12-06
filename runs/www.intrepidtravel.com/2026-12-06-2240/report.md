# UI/UX audit: www.intrepidtravel.com (2026-12-06)
Pages: https://www.intrepidtravel.com/en (status 200) at 1280 and 390 px. Read-only: no forms sent, no accounts made, robots.txt respected.

Draft: measured findings only. Judgement findings (J01 ...) are added when Claude runs the skill on this folder.

## Top fixes

1. [high] Contrast: 7 pieces of text under the standard; the faintest is #ffffff on #ffffff at 1:1 (72px, "Last minute deals"). WCAG 2.2 asks 3:1.  `contrast:en`
   Where: div.pnx-height--100 > div.banner-overlay__wrap > div.banner-overlay__container > h2.pnx-font-weight--medium.banner-overlay__title; div.pnx-card__image-inner > div.pnx-card__image-media > div.pnx-card__image--overlay:nth-of-type(3) > div.pnx-heading-3.pnx-color--primary-white; div.pnx-grid.pnx-grid--no-spacing:nth-of-type(1) > div.pnx-field.pnx-grid__cell:nth-of-type(1) > label.pnx-field__label > span.pnx-field__required; and 2 more
   Evidence: colour.lowContrast at 1280 px; shots/en-390.png, shots/en-1280.png
   Rule: accessibility.text-contrast-sufficient, https://baymard.com/research-articles/european-accessibility-act-2025
   Fix: Darken #ffffff (or lighten its background) until it reaches 3:1 against #ffffff.

2. [high] Tap targets: 60 controls smaller than 44 px at 390 px, 30 of them under 24 px (the WCAG AA floor). The yardstick is 44 px.  `tap-targets:en`
   Where: nav.pnx-header-bar__container-left > ul.pnx-header-bar__navigation > li.pnx-header-bar__navigation_logo.pnx-margin-left--1:nth-of-type(1) > a.pnx-text-link "" 88x19; div.find-trip__autocomplete:nth-of-type(1) > div.autocomplete.pnx-margin-right--0 > label.autocomplete__input-wrapper > input.autocomplete__input "Search for a Destination, Trip name or Tour code" 340x30; div.find-trip__date-filter.pnx-display--inline-flex:nth-of-type(2) > div.pnx-width--100.pnx-padding-x--xs > div.pnx-date-range-picker.calendar-date-range-filter__picker > button.pnx-date-range-picker__trigger.pnx-date-range-picker__trigger--no-border "Travel dates" 322x40; and 22 more
   Evidence: targets.small at 390 px; shots/en-390.png, shots/en-1280.png
   Rule: mobile.tap-target-size, https://baymard.com/research-articles/mobile-commerce-design
   Fix: Give each link and button at least 44 x 44 px of hit area with padding or a larger ::before, starting with the smallest.

3. [high] Mobile: a fixed or sticky layer covers 41% of the 390 px screen (344 px high).  `fixed-bars:en`
   Where: div#onetrust-banner-sdk
   Evidence: fixed at 390 px; check the screenshot (often a cookie or sign-up layer); shots/en-390.png, shots/en-1280.png
   Rule: mobile.fixed-bars-leave-room, https://baymard.com/research-articles/mobile-commerce-design
   Fix: Shrink it to a slim bar or let visitors close it with one tap; keep the page's buttons visible.

4. [medium] Type: 10 font sizes on the page (13px; 15px; 12px; 20px; 16px; 28px; 72px; 16.7px; and 2 more). The site's tokens define 1.  `type-sizes:en`
   Where: https://www.intrepidtravel.com/en
   Evidence: type.sizes at 1280 px; shots/en-390.png, shots/en-1280.png
   Rule: system.type-sizes, https://designsystem.digital.gov/components/typography/
   Fix: Map each size to the nearest step of one type scale and drop the in-between sizes.

5. [medium] Type: 1 pieces of text under 12 px at 390 px (10.8px). Nothing should be under 12 px.  `tiny-text:en`
   Where: https://www.intrepidtravel.com/en
   Evidence: type.sizes at 390 px; shots/en-390.png, shots/en-1280.png
   Rule: content.readable-font-size, https://baymard.com/blog/website-usability
   Fix: Raise the smallest text to 12 px or more; body text to 16 px.

6. [medium] Buttons: 14 different button looks on one page. The default yardstick is 3 (main, secondary, text).  `button-looks:en`
   Where: "Japan" div.popular-destination-card > a > div.popular-destination-card__button > button.pnx-button.pnx-button--round (46px high, radius 100px, pad 24px, #ffffff, 15px); "Destinations" a#pnx-header-bar__navigation-link-0 (63px high, radius 0px, pad 0px, no fill, 16px); "Only Intrepid experience" div.pnx-tabs__tab-content > div.pnx-tabs__tab-items > div.pnx-tabs__tab:nth-of-type(1) > button.pnx-tabs__button.pnx-is-active (48px high, radius 4px, pad 0px, no fill, 20px); "Explore trips" div.pnx-height--100 > div.banner-overlay__wrap > div.banner-overlay__container > a.pnx-button.pnx-button--special (46px high, radius 100px, pad 24px, #eb0000, 15px); and 10 more
   Evidence: shape.controlLooks at 1280 px; shots/en-390.png, shots/en-1280.png
   Rule: system.button-looks, https://ux-audit.com/ui-audit/
   Fix: Make every button one of three components with fixed height, radius and padding.

7. [low] Forms: 1 personal-detail field without an autocomplete hint, so browsers cannot fill them in.  `autocomplete:en`
   Where: email
   Evidence: forms[].rows autocomplete; shots/en-390.png, shots/en-1280.png
   Rule: wcag-1.3.5, https://www.w3.org/WAI/WCAG22/quickref/#identify-input-purpose
   Fix: Add autocomplete="name", "email", "tel", "postal-code" and so on.

8. [low] Type: 4 font weights (400; 600; 500; 700). The default yardstick is 2 to 3.  `font-weights:en`
   Where: https://www.intrepidtravel.com/en
   Evidence: type.weights at 1280 px; shots/en-390.png, shots/en-1280.png
   Rule: system.font-weights, https://designsystem.digital.gov/components/typography/
   Fix: Keep regular, one strong weight, and at most one more.

9. [low] Colour: 6 text colours (#000000; #ffffff; #757575; #efefef; #d8343d; #0042e5). The default yardstick is 3 plus white on dark.  `text-colours:en`
   Where: https://www.intrepidtravel.com/en
   Evidence: colour.text at 1280 px; shots/en-390.png, shots/en-1280.png
   Rule: system.text-colours, https://ux-audit.com/ui-audit/
   Fix: Merge near-identical greys into primary, secondary and muted text colours.

10. [low] Shape: 8 corner radii (100px; 16px; 8px; 4px; 80px; 32px; and 2 more). The site's tokens define 6.  `radii:en`
   Where: https://www.intrepidtravel.com/en
   Evidence: shape.radii at 1280 px; shots/en-390.png, shots/en-1280.png
   Rule: system.radii, https://ux-audit.com/ui-audit/
   Fix: Use one radius for controls, one for containers, and full for pills.

## Passed

Measured and passed: sideways, headings, form-labels, field-font, img-alt, unnamed-controls, vague-links, typefaces, slow-paint, layout-shift, console-errors, page-language, line-length, line-height.

## Not tested

Anything that needs a form send, a sign-in, a purchase or a search (error messages, checkout, accounts). Keyboard focus and screen-reader order (needs a person or a scripted keyboard pass). Judgement rules: menu wording, offer on the first screen, trust, content; Claude adds these when the skill runs.
