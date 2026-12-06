# UI/UX audit: www.allbirds.com (2026-12-06)
Pages: https://www.allbirds.com/ (status 200) at 1280 and 390 px. Read-only: no forms sent, no accounts made, robots.txt respected.

Draft: measured findings only. Judgement findings (J01 ...) are added when Claude runs the skill on this folder.

## Top fixes

1. [high] Contrast: 13 pieces of text under the standard; the faintest is #212121 on #212121 at 1:1 (12px, "SIGN UP"). WCAG 2.2 asks 4.5:1.  `contrast:home`
   Where: form#contact_form > div.relative.flex > button.btn.btn-outline; ul.swiper-wrapper.relative > li.swiper-slide.text-white > div.pointer-events-none.absolute > p.z-content.relative; ul.swiper-wrapper.relative > li.swiper-slide.text-white > div.pointer-events-none.absolute > h1.z-content.relative; and 10 more
   Evidence: colour.lowContrast at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: accessibility.text-contrast-sufficient, https://baymard.com/research-articles/european-accessibility-act-2025
   Fix: Darken #212121 (or lighten its background) until it reaches 4.5:1 against #212121.

2. [high] Tap targets: 35 controls smaller than 44 px at 390 px, 4 of them under 24 px (the WCAG AA floor). The yardstick is 44 px.  `tap-targets:home`
   Where: section#shopify-section-sections--16476871000144__global-banner > div.relative > div.swiper.text-white > button.swiper-prev-button.z-content:nth-of-type(1) "" 24x24; section#shopify-section-sections--16476871000144__global-banner > div.relative > div.swiper.text-white > button.swiper-next-button.z-content:nth-of-type(2) "" 24x24; div.absolute.top-5:nth-of-type(1) > div.relative.flex:nth-of-type(1) > div.flex.items-center:nth-of-type(1) > button.relative.inline-flex "Open main menu" 24x24; and 22 more
   Evidence: targets.small at 390 px; shots/home-390.png, shots/home-1280.png
   Rule: mobile.tap-target-size, https://baymard.com/research-articles/mobile-commerce-design
   Fix: Give each link and button at least 44 x 44 px of hit area with padding or a larger ::before, starting with the smallest.

3. [high] Forms: 1 field without a label, 1 of them with only placeholder text that disappears on typing. The standard is a visible label on every field.  `form-labels:home`
   Where: input#Email (placeholder only: "Email Address")
   Evidence: forms[].unlabelled at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: forms.label-stays-visible, https://baymard.com/research-articles/mobile-forms-avoid-inline-labels
   Fix: Add a visible <label for> above each field; keep the placeholder only as an example.

4. [high] Names: 2 link or buttons without text or label a screen reader can read.  `unnamed-controls:home`
   Where: section#shopify-section-sections--16476871000144__global-banner > div.relative > div.swiper.text-white > button.swiper-prev-button.z-content:nth-of-type(1); section#shopify-section-sections--16476871000144__global-banner > div.relative > div.swiper.text-white > button.swiper-next-button.z-content:nth-of-type(2)
   Evidence: names.unnamed at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: accessibility.controls-and-fields-have-names, https://baymard.com/research-articles/names-accessibility
   Fix: Add visible text or an aria-label that says what each one does.

5. [high] Mobile: a fixed or sticky layer covers 100% of the 390 px screen (844 px high).  `fixed-bars:home`
   Where: div#shopify-section-sections--16476870967376__geofencing > div.section-sections--16476870967376__geofencing > div.fixed.inset-0
   Evidence: fixed at 390 px; check the screenshot (often a cookie or sign-up layer); shots/home-390.png, shots/home-1280.png
   Rule: mobile.fixed-bars-leave-room, https://baymard.com/research-articles/mobile-commerce-design
   Fix: Shrink it to a slim bar or let visitors close it with one tap; keep the page's buttons visible.

6. [medium] Type: 6 pieces of text under 12 px at 390 px (10px). Nothing should be under 12 px.  `tiny-text:home`
   Where: https://www.allbirds.com/
   Evidence: type.sizes at 390 px; shots/home-390.png, shots/home-1280.png
   Rule: content.readable-font-size, https://baymard.com/blog/website-usability
   Fix: Raise the smallest text to 12 px or more; body text to 16 px.

7. [medium] Buttons: 9 different button looks on one page. The default yardstick is 3 (main, secondary, text).  `button-looks:home`
   Where: "MEN" div.relative.hidden:nth-of-type(2) > div.flex.w-full > div.flex.flex-1:nth-of-type(2) > button.cursor-pointer.items-center:nth-of-type(1) (16px high, radius 0px, pad 0px, no fill, 12px); "" section#shopify-section-sections--16476871000144__global-banner > div.relative > div.swiper.text-white > button.swiper-prev-button.z-content:nth-of-type(1) (24px high, radius 0px, pad 0px, no fill, 16px); "QUICK ADD" div.group.relative > div.ab-qa-home-info.mt-auto:nth-of-type(3) > div.ab-qa-row.flex > button.ab-qa-link (24px high, radius 0px, pad 0px, no fill, 12px); "SHOP MEN" li.swiper-slide.text-white > div.pointer-events-none.absolute > div.z-content.pointer-events-auto > a.btn.btn-primary:nth-of-type(1) (33px high, radius full, pad 16px, #ffffff, 12px); and 5 more
   Evidence: shape.controlLooks at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: system.button-looks, https://ux-audit.com/ui-audit/
   Fix: Make every button one of three components with fixed height, radius and padding.

8. [low] Forms: 1 personal-detail field without an autocomplete hint, so browsers cannot fill them in.  `autocomplete:home`
   Where: contact[email]
   Evidence: forms[].rows autocomplete; shots/home-390.png, shots/home-1280.png
   Rule: wcag-1.3.5, https://www.w3.org/WAI/WCAG22/quickref/#identify-input-purpose
   Fix: Add autocomplete="name", "email", "tel", "postal-code" and so on.

9. [low] Type: 3 typefaces (Geograph; Akkurat Mono; Self Modern). The default yardstick is 1, at most 2.  `typefaces:home`
   Where: https://www.allbirds.com/
   Evidence: type.families at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: system.typefaces, https://designsystem.digital.gov/components/typography/
   Fix: Use one family for text and at most one for headings.

10. [low] Reliability: 2 script errors in the browser console on load.  `console-errors:home`
   Where: https://www.allbirds.com/
   Evidence: Failed to load resource: the server responded with a status of 403 (); Framing 'https://shop.app/' violates the following Content Security Policy direc; shots/home-390.png, shots/home-1280.png
   Rule: performance.works-when-extras-fail, https://baymard.com/research-articles/bugs-and-user-experience
   Fix: Fix or remove the failing scripts; check nothing visible depends on them.

## Passed

Measured and passed: sideways, headings, field-font, img-alt, vague-links, type-sizes, font-weights, text-colours, radii, slow-paint, layout-shift, page-language, line-length, line-height.

## Not tested

Anything that needs a form send, a sign-in, a purchase or a search (error messages, checkout, accounts). Keyboard focus and screen-reader order (needs a person or a scripted keyboard pass). Judgement rules: menu wording, offer on the first screen, trust, content; Claude adds these when the skill runs.
