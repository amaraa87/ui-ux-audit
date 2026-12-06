# UI/UX audit: basecamp.com (2026-12-06)
Pages: https://basecamp.com/ (status 200) at 1280 and 390 px. Read-only: no forms sent, no accounts made, robots.txt respected.

Draft: measured findings only. Judgement findings (J01 ...) are added when Claude runs the skill on this folder.

## Top fixes

1. [high] Tap targets: 62 controls smaller than 44 px at 390 px, 39 of them under 24 px (the WCAG AA floor). The yardstick is 44 px.  `tap-targets:home`
   Where: div.nav__container > div.nav__content > div.nav__logo:nth-of-type(1) > a "Basecamp" 40x33; div.nav__container > div.nav__content > div.nav__actions:nth-of-type(2) > button.menu-toggle "Menu" 36x36; main#main-content > div.site > nav.hero-nav.hero-nav--large-thumbnail > button.hero__tour-button.modal-trigger "Take a 3-minute tour See" 191x38; and 22 more
   Evidence: targets.small at 390 px; shots/home-390.png, shots/home-1280.png
   Rule: mobile.tap-target-size, https://baymard.com/research-articles/mobile-commerce-design
   Fix: Give each link and button at least 44 x 44 px of hit area with padding or a larger ::before, starting with the smallest.

2. [medium] Forms: 1 field with text under 16 px at 390 px, so iPhones zoom in when they are tapped. The yardstick is 16 px.  `field-font:home`
   Where: EMAIL 11.25px
   Evidence: forms[].under16px at 390 px; shots/home-390.png, shots/home-1280.png
   Rule: content.readable-font-size, https://baymard.com/blog/website-usability
   Fix: Set input, select and textarea font-size to 16 px on phones.

3. [medium] Type: 11 font sizes on the page (15.3px; 17px; 13.6px; 11.9px; 20.4px; 37.4px; 11.6px; 24.5px; and 3 more). The site's tokens define 3.  `type-sizes:home`
   Where: https://basecamp.com/
   Evidence: type.sizes at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: system.type-sizes, https://designsystem.digital.gov/components/typography/
   Fix: Map each size to the nearest step of one type scale and drop the in-between sizes.

4. [medium] Type: 116 pieces of text under 12 px at 390 px (11.3px; 10px; 8.8px; and 2 more). Nothing should be under 12 px.  `tiny-text:home`
   Where: https://basecamp.com/
   Evidence: type.sizes at 390 px; shots/home-390.png, shots/home-1280.png
   Rule: content.readable-font-size, https://baymard.com/blog/website-usability
   Fix: Raise the smallest text to 12 px or more; body text to 16 px.

5. [medium] Buttons: 11 different button looks on one page. The default yardstick is 3 (main, secondary, text).  `button-looks:home`
   Where: "Basecamp 5 is here" div.footer__links:nth-of-type(3) > ul > li:nth-of-type(1) > a (32px high, radius 0px, pad 10.7236px, #1476f5, 15.3194px); "Try Basecamp free" div.site > div.hero-grid.hero-grid--ready:nth-of-type(1) > div.hero__more:nth-of-type(3) > a.button.button--glow:nth-of-type(1) (44px high, radius 0px, pad 18.7238px, #117af3, 17.0216px); "Breakfast with Basecamp: Chicago" button#breakfast (597px high, radius 0px, pad 0px, no fill, 27.2346px); "Meet Eron, our Head of Technical Ops" button#eron (291px high, radius 0px, pad 0px, no fill, 27.2346px); and 7 more
   Evidence: shape.controlLooks at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: system.button-looks, https://ux-audit.com/ui-audit/
   Fix: Make every button one of three components with fixed height, radius and padding.

6. [medium] Reading: 1 paragraph running over 80 characters a line at 1280 px (longest listed 82). The yardstick is 45 to 75.  `line-length:home`
   Where: body > footer.footer > div.footer__header:nth-of-type(1) > p
   Evidence: type.longLines at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: content.line-length-readable, https://baymard.com/research-articles/line-length-readability
   Fix: Cap the text column at about 65ch.

7. [low] Forms: 1 personal-detail field without an autocomplete hint, so browsers cannot fill them in.  `autocomplete:home`
   Where: EMAIL
   Evidence: forms[].rows autocomplete; shots/home-390.png, shots/home-1280.png
   Rule: wcag-1.3.5, https://www.w3.org/WAI/WCAG22/quickref/#identify-input-purpose
   Fix: Add autocomplete="name", "email", "tel", "postal-code" and so on.

8. [low] Type: 4 font weights (400; 500; 600; 800). The default yardstick is 2 to 3.  `font-weights:home`
   Where: https://basecamp.com/
   Evidence: type.weights at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: system.font-weights, https://designsystem.digital.gov/components/typography/
   Fix: Keep regular, one strong weight, and at most one more.

9. [low] Reading: 2 long paragraphs with line height under 1.4 (tightest listed 1.3). The yardstick is 1.4 to 1.6.  `line-height:home`
   Where: div.watch__card.card > div.headline:nth-of-type(1) > div.headline__article:nth-of-type(2) > p; body > footer.footer > div.footer__header:nth-of-type(1) > p
   Evidence: type.tightBody at 1280 px; shots/home-390.png, shots/home-1280.png
   Rule: system.line-height, https://designsystem.digital.gov/components/typography/
   Fix: Set body line-height to 1.5.

## Passed

Measured and passed: contrast, sideways, headings, form-labels, img-alt, unnamed-controls, vague-links, typefaces, text-colours, radii, fixed-bars, slow-paint, layout-shift, console-errors, page-language.

## Not tested

Anything that needs a form send, a sign-in, a purchase or a search (error messages, checkout, accounts). Keyboard focus and screen-reader order (needs a person or a scripted keyboard pass). Judgement rules: menu wording, offer on the first screen, trust, content; Claude adds these when the skill runs.
