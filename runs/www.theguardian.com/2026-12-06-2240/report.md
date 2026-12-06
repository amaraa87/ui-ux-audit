# UI/UX audit: www.theguardian.com (2026-12-06)
Pages: https://www.theguardian.com/international (status 200) at 1280 and 390 px. Read-only: no forms sent, no accounts made, robots.txt respected.

Draft: measured findings only. Judgement findings (J01 ...) are added when Claude runs the skill on this folder.

## Top fixes

1. [high] Contrast: 25 pieces of text under the standard; the faintest is #f6f6f6 on #ededed at 1.08:1 (28px, "‘You choose a side – darkness "). WCAG 2.2 asks 3:1.  `contrast:international`
   Where: div.dcr-15mmvml:nth-of-type(2) > div.dcr-79elbk:nth-of-type(1) > h3.card-headline.dcr-1jtgk98 > span.show-underline.headline-text; div.dcr-148rru0:nth-of-type(2) > div.dcr-79elbk > h3.card-headline.dcr-16o0wyb > span.show-underline.headline-text; div.dcr-148rru0:nth-of-type(2) > div.dcr-79elbk > h3.card-headline.dcr-1q21ff > span.show-underline.headline-text; and 5 more
   Evidence: colour.lowContrast at 1280 px; shots/international-390.png, shots/international-1280.png
   Rule: accessibility.text-contrast-sufficient, https://baymard.com/research-articles/european-accessibility-act-2025
   Fix: Darken #f6f6f6 (or lighten its background) until it reaches 3:1 against #ededed.

2. [high] Tap targets: 84 controls smaller than 44 px at 390 px, 22 of them under 24 px (the WCAG AA floor). The yardstick is 44 px.  `tap-targets:international`
   Where: nav.dcr-lypmm > div.dcr-1qwi0bi:nth-of-type(1) > div.dcr-1abk4gn > button.dcr-y0z16u "Int" 27x24; a#navigation "News" 47x34; div.dcr-1ol5284:nth-of-type(3) > ul.dcr-13jzq1 > li.dcr-1bet492:nth-of-type(2) > a.dcr-1lb40gj "Opinion" 73x34; and 22 more
   Evidence: targets.small at 390 px; shots/international-390.png, shots/international-1280.png
   Rule: mobile.tap-target-size, https://baymard.com/research-articles/mobile-commerce-design
   Fix: Give each link and button at least 44 x 44 px of hit area with padding or a larger ::before, starting with the smallest.

3. [high] Names: 3 link or buttons without text or label a screen reader can read.  `unnamed-controls:international`
   Where: video#video-collection-6-standard-6; div.dcr-l97w7y > div.dcr-179wty7 > div.controls-container.dcr-1b9w9mp > button.play-pause-icon.dcr-19641bk; video#video-collection-18-feature-0
   Evidence: names.unnamed at 1280 px; shots/international-390.png, shots/international-1280.png
   Rule: accessibility.controls-and-fields-have-names, https://baymard.com/research-articles/names-accessibility
   Fix: Add visible text or an aria-label that says what each one does.

4. [high] Mobile: a fixed or sticky layer covers 100% of the 390 px screen (844 px high).  `fixed-bars:international`
   Where: div#sp_message_container_1533645
   Evidence: fixed at 390 px; check the screenshot (often a cookie or sign-up layer); shots/international-390.png, shots/international-1280.png
   Rule: mobile.fixed-bars-leave-room, https://baymard.com/research-articles/mobile-commerce-design
   Fix: Shrink it to a slim bar or let visitors close it with one tap; keep the page's buttons visible.

5. [medium] Headings: 0 main headings (h1). The standard is one h1 and no skipped levels.  `headings:international`
   Where: h1-h6
   Evidence: headings.h1, headings.skips; shots/international-390.png, shots/international-1280.png
   Rule: accessibility.page-titles-and-heading-order, https://baymard.com/research-articles/european-accessibility-act-2025
   Fix: Mark the page's one main title as h1 and the rest as h2 and below.

6. [medium] Links: 1 link saying only "Learn more" or similar, not where they lead.  `vague-links:international`
   Where: section.dcr-sy35mr:nth-of-type(2) > div.dcr-5rfkd6 > div.dcr-n69vb5 > a.dcr-1hmjp3l -> https://www.theguardian.com/info/2024/feb/28/what-is-the-deeply-read-list
   Evidence: names.vagueLinks; shots/international-390.png, shots/international-1280.png
   Rule: accessibility.link-text-names-destination, https://baymard.com/research-articles/links-accessibility
   Fix: Name the destination: "Read the delivery terms", not "Read more".

7. [medium] Type: 8 font sizes on the page (15px; 17px; 20px; 14px; 12px; 24px; 28px; 34px). The default yardstick is 6.  `type-sizes:international`
   Where: https://www.theguardian.com/international
   Evidence: type.sizes at 1280 px; shots/international-390.png, shots/international-1280.png
   Rule: system.type-sizes, https://designsystem.digital.gov/components/typography/
   Fix: Map each size to the nearest step of one type scale and drop the in-between sizes.

8. [medium] Buttons: 9 different button looks on one page. The default yardstick is 3 (main, secondary, text).  `button-looks:international`
   Where: "Opinion" div.dcr-1ol5284:nth-of-type(3) > ul.dcr-13jzq1 > li.dcr-1bet492:nth-of-type(2) > a.dcr-1lb40gj (52px high, radius 0px, pad 6px, #052962, 24px); "News" a#navigation (52px high, radius 0px, pad 0px, #052962, 24px); "Move highlight stories forwards" div.dcr-1c6gnzc > span.dcr-qda0hp > div.dcr-vbq6c6 > button.dcr-1qr4kco (36px high, radius 36px, pad 0px, #052962, 17px); "Int" nav.dcr-lypmm > div.dcr-1qwi0bi:nth-of-type(1) > div.dcr-1abk4gn > button.dcr-y0z16u (28px high, radius 0px, pad 0px, no fill, 17px); and 5 more
   Evidence: shape.controlLooks at 1280 px; shots/international-390.png, shots/international-1280.png
   Rule: system.button-looks, https://ux-audit.com/ui-audit/
   Fix: Make every button one of three components with fixed height, radius and padding.

9. [low] Colour: 18 text colours (#121212; #ffffff; #707070; #c70000; #866d50; #333333; and 12 more). The default yardstick is 3 plus white on dark.  `text-colours:international`
   Where: https://www.theguardian.com/international
   Evidence: colour.text at 1280 px; shots/international-390.png, shots/international-1280.png
   Rule: system.text-colours, https://ux-audit.com/ui-audit/
   Fix: Merge near-identical greys into primary, secondary and muted text colours.

10. [low] Shape: 6 corner radii (50%; 40px; 100%; 12px; 36px; 44px). The default yardstick is 3.  `radii:international`
   Where: https://www.theguardian.com/international
   Evidence: shape.radii at 1280 px; shots/international-390.png, shots/international-1280.png
   Rule: system.radii, https://ux-audit.com/ui-audit/
   Fix: Use one radius for controls, one for containers, and full for pills.

## Passed

Measured and passed: sideways, form-labels, field-font, autocomplete, img-alt, tiny-text, font-weights, typefaces, slow-paint, layout-shift, console-errors, page-language, line-length, line-height.

## Not tested

Anything that needs a form send, a sign-in, a purchase or a search (error messages, checkout, accounts). Keyboard focus and screen-reader order (needs a person or a scripted keyboard pass). Judgement rules: menu wording, offer on the first screen, trust, content; Claude adds these when the skill runs.
