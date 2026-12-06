# Mobile: 21 rules

## Contents

- mobile.fixed-bars-leave-room (high): Stop banners and fixed bars from hiding buttons on phones
- mobile.floating-chat-covers-content (high): Keep floating chat buttons from covering the page on phones
- mobile.image-zoom-gestures (high): Support pinch and double-tap zoom on item pictures
- mobile.main-action-visible-without-scrolling (high): Keep the main button in view on phones at key steps
- mobile.no-detail-sub-pages (high): Keep all of an item's content on its one page
- mobile.overlays-easy-to-close (high): Make every pop-up easy to close on a phone
- mobile.tap-target-size (high): Make everything tappable big enough and well spaced
- mobile.ask-permissions-in-context (medium): Ask for location or notifications only when needed
- mobile.collapsed-sections (medium): Collapse long phone pages into clearly titled sections
- mobile.filters-in-own-panel (medium): Open phone filters in their own panel
- mobile.fitting-touch-keyboard (medium): Open the right phone keyboard for each field
- mobile.images-scale-in-landscape (medium): Let item pictures grow when a phone is turned sideways
- mobile.no-autocorrect-on-names-and-email (medium): Switch off auto-correct for names, addresses and e-mail
- mobile.path-links-look-tappable (medium): Make the category path easy to spot and tap on phones
- mobile.readable-text-in-images (medium): Keep text inside pictures readable on phones
- mobile.same-content-on-all-screens (medium): Show the same content on phones and on large screens
- mobile.search-query-easy-to-edit (medium): Make the searched words easy to edit on a phone
- mobile.sideways-row-shows-more (medium): Show that a sideways-scrolling row continues
- mobile.undo-or-confirm-risky-actions (medium): Let visitors undo a mistaken tap on risky actions
- mobile.search-keyboard-shows-search-key (low): Make the phone keyboard show a search key
- mobile.short-sideways-rows (low): Keep sideways-scrolling rows under half the phone screen

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding.

### mobile.fixed-bars-leave-room: Stop banners and fixed bars from hiding buttons on phones
high | measure on the page | any / any

On phones, anything pinned to the screen (an offer or app banner, a cookie notice, a promo strip, a fixed header or bottom bar) never sits on top of a main action button, an apply or done button, or the way out of an open panel, and together such elements leave most of the screen to the page. Many visitors never dismiss a banner, so whatever it hides stays hidden. Promotional banners show on a few pages only, such as the home page, go away once the visitor moves on, and stay away after being closed.

Check: At 390 × 844 and at 844 × 390 (landscape), on each page type and with each panel open (menu, filter panel, gallery, added-to-cart notice), collect all fixed or sticky elements. Fail if any of them intersects a primary button, an apply, done or close control, or a form field; fail if together they cover half or more of the viewport height. Dismiss each banner and open a second page: fail if it is shown again.

Sources: https://baymard.com/blog/benefits-ux-audit-ecommerce https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/blog/website-usability https://baymard.com/research-articles/back-button-expectations https://baymard.com/research-articles/deemphasize-install-app-ads https://baymard.com/research-articles/food-delivery-takeout-launch https://baymard.com/research-articles/live-chat-usability-issues https://baymard.com/research-articles/mobile-commerce-design https://baymard.com/research-articles/responsive-upscaling https://baymard.com/research-articles/travel-accommodations-booking-search

### mobile.floating-chat-covers-content: Keep floating chat buttons from covering the page on phones
high | measure on the page | any / any

A chat bubble or other button that floats over every page sooner or later sits on top of something needed (a button, an option, a line of text), and on a phone it usually cannot be moved or closed. On phones offer chat as an ordinary link in the footer, header or help and contact pages, or at least make the floating element closable and clear of controls.

Check: At 390px width, on every page type and at each scroll position (top, each viewport step, bottom, and with the menu, a filter panel, search suggestions or a focused form field open), take the box of every fixed-position floating element and test it for intersection with links, buttons, inputs and text underneath. Fail if it covers an interactive element or text anywhere and has no close control.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/split-testing https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/live-chat-usability-issues

### mobile.image-zoom-gestures: Support pinch and double-tap zoom on item pictures
high | measure on the page | any / detail

On phones, item pictures zoom with both a two-finger pinch and a double tap, because visitors try either one, and the page does not switch off zooming altogether. A short hint that fades after a few seconds tells visitors that zoom works; it uses an icon or the wording for a double tap instead of relying on the word “pinch”, and it never stays on top of the picture.

Check: At 390px width with touch emulation, double-tap and then pinch the main gallery image (inline or in its enlarged view); fail if either gesture leaves the image scale unchanged. Also fail if the viewport meta tag sets user-scalable=no or maximum-scale=1 while the gallery offers no zoom of its own.

Sources: https://baymard.com/blog/ux-design-examples https://baymard.com/blog/website-usability https://baymard.com/research-articles/deprioritize-view-in-room-augmented-reality https://baymard.com/research-articles/ensure-sufficient-image-resolution-and-zoom https://baymard.com/research-articles/mobile-app-ux-trends https://baymard.com/research-articles/mobile-image-gestures https://baymard.com/research-articles/scale-mobile-product-images-in-landscape

### mobile.main-action-visible-without-scrolling: Keep the main button in view on phones at key steps
high | measure on the page | any / detail, contact

On a phone the main action of a key page (add to cart, book, send, place the order) can be seen without scrolling, or stays in view while scrolling. On a small screen visitors see only a slice of the page, so a main button far down is easily never found.

Check: At 390x844px, on each detail page and each step of the order or booking flow, locate the main action button. Fail if its top edge is below the first screen and it is not fixed in view while scrolling.

Sources: https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/research-articles/office-depot-order-review-experience

### mobile.no-detail-sub-pages: Keep all of an item's content on its one page
high | read the content | any / detail

Description, reviews, specifications, delivery details and questions all sit on the item's own detail page, on phones just as on wide screens. They are not moved to separate sub-pages behind a link: some visitors never notice the link, and the back button then drops others in the list instead of on the item. Leaving content out to shorten the page is not the answer either; collapse it instead.

Check: For each detail page, check whether any main section (description, reviews, specifications, delivery, questions) is only a link to another page, or opens as a separate full-screen page, instead of being present in the page itself. Fail if so, also when it happens only in the phone layout.

Sources: https://baymard.com/research-articles/avoid-using-subpages https://baymard.com/research-articles/just-copy-amazon-fallacy

### mobile.overlays-easy-to-close: Make every pop-up easy to close on a phone
high | measure on the page | any / any

Every pop-up, panel or overlay that opens over the page can be closed easily on a phone, with a close control that is plainly visible and big enough to tap. Overlays that intrude or cannot be dismissed are among the common serious phone problems.

Check: At 390px width open each overlay the page can show (menu, filter panel, gallery, pop-up, chat). Fail if no visible close control exists inside the viewport, or if its tappable area is smaller than about 44 by 44 CSS pixels.

Sources: https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/research-articles/allow-navigation-across-reviews-from-reviewer-images

### mobile.tap-target-size: Make everything tappable big enough and well spaced
high | measure on the page | any / any

On phones every link, button, menu row, close mark and slider handle has a touch area of at least about 7 × 7 mm, with clear space between neighbours, so taps register and do not land on the wrong thing. Missed and stray taps are nearly always caused by the page, not by clumsy fingers.

Check: At 390px width, measure the clickable box of every link, button, input and custom control (including close marks, menu rows, slider handles, list-page controls). Fail any box smaller than about 7 × 7 mm (roughly 44 × 44 CSS px on a common phone), and flag neighbouring targets whose boxes overlap or touch with no gap.

Sources: https://baymard.com/blog/benefits-ux-audit-ecommerce https://baymard.com/blog/button-design https://baymard.com/blog/conversion-audit https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/blog/ux-design-examples https://baymard.com/blog/ux-statistics https://baymard.com/blog/website-usability https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/back-button-expectations https://baymard.com/research-articles/handling-accidental-taps-on-touch-devices https://baymard.com/research-articles/live-chat-usability-issues https://baymard.com/research-articles/mobile-commerce-design https://baymard.com/research-articles/mobile-dropdown-navigation https://baymard.com/research-articles/provide-comparison-features

### mobile.ask-permissions-in-context: Ask for location or notifications only when needed
medium | measure on the page | any / any

The site does not ask for the visitor's location, for permission to send notifications or for a sign-up as soon as it opens. Location is requested only when the visitor uses a feature that needs it, such as finding the nearest branch or pickup point, and notifications only after a purchase or booking, when their benefit can be explained. Requests stacked at arrival feel pushy and are dismissed.

Check: Load the home page and one detail page in a fresh browser profile and wait 10 seconds without interacting. Fail if a browser permission prompt for location or notifications appears, or a sign-up request opens, before any click.

Sources: https://baymard.com/research-articles/native-mobile-apps-launch

### mobile.collapsed-sections: Collapse long phone pages into clearly titled sections
medium | measure on the page | any / detail

When a detail page is long on a phone, its main sections are shown as a stack of collapsed sections that open in place. Every main section uses the same pattern, the stack is not interrupted by promotions or related items, each title says in ordinary words what is inside, and titles of countable content carry the count, such as the number of reviews.

Check: At 390px width, list the main sections of the detail page. Fail if some are collapsed sections while others use a different pattern (sub-page, tab), if an unrelated block sits between two collapsed sections, or if a reviews or questions title lacks its count.

Sources: https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/product-spec-sheet-ux-design https://baymard.com/research-articles/avoid-horizontal-tabs https://baymard.com/research-articles/avoid-using-subpages https://baymard.com/research-articles/return-on-click-investment

### mobile.filters-in-own-panel: Open phone filters in their own panel
medium | measure on the page | any / list

On phones the filters open as a full-screen or bottom panel from a clearly named button that stays in view while the list scrolls. Choices take effect through one confirm button that states how many items will be shown, and every option is at least 44 by 44 points so a thumb can hit it.

Check: At 390px width on a list with filters, fail if the filter controls are squeezed in beside or inline with the list, if the button that opens them scrolls out of view, if the panel has no confirm button showing the resulting number of items, or if any option's tap area is smaller than 44 by 44.

Sources: https://baymard.com/blog/ecommerce-filter-ui https://baymard.com/blog/product-listing-page-plp-ux

### mobile.fitting-touch-keyboard: Open the right phone keyboard for each field
medium | measure on the page | any / contact

On a phone each field brings up the keyboard that fits it: the phone pad for a phone number, the e-mail layout for an e-mail address, a digits-only pad for purely numeric entries such as a quantity, a postcode made of digits or a card number. This is done the same way for every such field, because bigger keys mean fewer typing slips and a letter keyboard on one numeric field after a number pad on another makes people doubt what belongs there.

Check: For every input read the type, inputmode and pattern attributes. Fail if a phone field is not type=tel, an e-mail field is not type=email, or a digits-only field (quantity, number of people, numeric postcode, card number) has neither inputmode=numeric / decimal nor type=tel / number. Also fail if some digits-only fields in one form get the number pad and others do not.

Sources: https://baymard.com/blog/benefits-ux-audit-ecommerce https://baymard.com/blog/conversion-audit https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/blog/ux-statistics https://baymard.com/blog/website-usability https://baymard.com/research-articles/input-masking-form-field https://baymard.com/research-articles/mobile-checkout https://baymard.com/research-articles/mobile-touch-keyboards

### mobile.images-scale-in-landscape: Let item pictures grow when a phone is turned sideways
medium | measure on the page | any / detail

On a phone, the main pictures of a detail page are sized relative to the screen width, so turning the phone to landscape makes them proportionally larger, and the picture loaded is sharp enough at that size. Many visitors rotate their phone precisely to see an item bigger.

Check: Load a detail page at 390x844, measure the rendered width of the main image, then reload at 844x390. Fail if the image's width does not grow by at least about half, or if the loaded image file is narrower than its displayed width in landscape.

Sources: https://baymard.com/research-articles/scale-mobile-product-images-in-landscape

### mobile.no-autocorrect-on-names-and-email: Switch off auto-correct for names, addresses and e-mail
medium | measure on the page | any / contact

Automatic spelling correction is off for fields whose content is not in a dictionary (personal names, street addresses, e-mail addresses), because otherwise the phone quietly rewrites a valid entry into a wrong one and it gets sent unnoticed. Automatic capital first letters are off for e-mail and web-address fields, where people stop to delete the capital; name and place fields may capitalise every word instead.

Check: For every input for a name, an address line or an e-mail address read the autocorrect attribute and fail if it is not “off”. For every e-mail and web-address input fail if autocapitalize is not “off” or “none”; check this on type=email inputs too.

Sources: https://baymard.com/blog/input-fields https://baymard.com/blog/website-usability https://baymard.com/research-articles/mobile-checkout https://baymard.com/research-articles/mobile-touch-keyboards

### mobile.path-links-look-tappable: Make the category path easy to spot and tap on phones
medium | measure on the page | any / detail

On phones the row of category links on a detail page is underlined, has a separator such as “>” or “/” between levels, looks different from the text around it and has clear space on all sides. If the full path does not fit, it stays on one line that can be swiped sideways, with a cut-off end hinting at more, and no level is dropped or hidden behind dots.

Check: At 390px on a detail page: fail if the path links have no underline in their resting state, if there is no visible separator between levels, or if a level present at 1280px is missing or replaced by an ellipsis. If the path is wider than the viewport, fail unless it scrolls horizontally on one line.

Sources: https://baymard.com/research-articles/implementing-mobile-hierarchy-breadcrumbs

### mobile.readable-text-in-images: Keep text inside pictures readable on phones
medium | judge | any / any

Text that is part of a picture file shrinks with the picture on a small screen. Either show the words as a real caption under the picture, or prepare the picture for phones with large, heading-sized text or a separate phone version. A picture whose text is sized for phones can be reused unchanged on wide screens.

Check: Take a screenshot at 390px width. For every image that contains embedded text, fail if any of that text is rendered smaller than the page's body text or cannot be read without zooming.

Sources: https://baymard.com/research-articles/bugs-and-user-experience https://baymard.com/research-articles/dimensions-measurements-product-size-image https://baymard.com/research-articles/ecommerce-layout-bugs https://baymard.com/research-articles/mobile-app-ux-trends https://baymard.com/research-articles/product-images-descriptive-text

### mobile.same-content-on-all-screens: Show the same content on phones and on large screens
medium | measure on the page | any / any

Screen size changes how content is packaged, not which content exists. Nothing important is dropped on a small screen, and nothing is added on a big screen merely because there is room: content not worth showing at normal width is not worth showing at all.

Check: Render each page at 390px, 1280px and 1920px width and compare the set of sections, headings, prices, buttons and paragraphs (content that is collapsed but can be opened counts as present). Fail for any block that is visible at one width and absent or hidden with no way to reveal it at another.

Sources: https://baymard.com/research-articles/product-page-suggestions-information https://baymard.com/research-articles/responsive-upscaling

### mobile.search-query-easy-to-edit: Make the searched words easy to edit on a phone
medium | measure on the page | any / list

On phones, tapping the shown query puts the cursor into the field straight away, and the clear (×) control has a generous tap area with clear space between it and the text. Query text that looks like a field but cannot be tapped, or a clear icon squeezed against a long query, cancels the benefit of keeping the query.

Check: Only when the site has a search field. At 390px width on the results page, tap the displayed query text and fail if no text input receives focus. If a clear control exists, submit a query long enough to fill the field and fail if the text touches or runs underneath the control, or if its tap area is clearly smaller than the other header buttons.

Sources: https://baymard.com/blog/search-bar-ui https://baymard.com/research-articles/persist-search-queries

### mobile.sideways-row-shows-more: Show that a sideways-scrolling row continues
medium | measure on the page | any / list

On phones, a row of active filters, shortcut filters or colour choices that scrolls sideways makes it obvious that more follows: the last visible entry is cut off with at least half of it showing, or it fades out, or arrows are displayed. A thin sliver or a clean edge reads as the end of the row.

Check: At 390px width, find each horizontally scrollable row of active filters, shortcut filters or colour choices whose content is wider than the screen. Fail if the last visible entry is either fully visible or less than half visible, and the row has no fade at its edge and no arrow.

Sources: https://baymard.com/research-articles/grocery-food-delivery-orders https://baymard.com/research-articles/how-to-design-applied-filters https://baymard.com/research-articles/mobile-interactive-color-swatches https://baymard.com/research-articles/promoting-product-filters https://baymard.com/research-articles/telco-ux-research

### mobile.undo-or-confirm-risky-actions: Let visitors undo a mistaken tap on risky actions
medium | measure on the page | any / any

Stray taps are frequent on touch screens. For actions that hurt when triggered by mistake (removing, sending, paying, leaving a half-filled checkout) offer an unobtrusive undo afterwards; where undo is not possible and the action is rare, ask for confirmation first. Frequent, harmless actions carry no confirmation question, because it slows everyone down.

Check: Click each remove, delete, clear or cancel control (cart line, saved item, form reset). Fail if the change takes effect with neither an undo control shown afterwards nor a confirmation step before it. Also fail if a confirmation dialog guards an ordinary repeatable action such as adding to the cart or changing a quantity.

Sources: https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/handling-accidental-taps-on-touch-devices

### mobile.search-keyboard-shows-search-key: Make the phone keyboard show a search key
low | measure on the page | any / any

The search field is marked up as a search input, so a phone's on-screen keyboard shows a clearly labelled search key instead of a generic return key. This comes in addition to the visible button beside the field, not instead of it.

Check: Only when the site has a search field. Read the input's attributes: pass if it has type="search" or enterkeyhint="search"; fail if it is a plain text input with neither.

Sources: https://baymard.com/blog/search-bar-ui https://baymard.com/research-articles/mobile-app-ux-trends https://baymard.com/research-articles/mobile-search-submit-button

### mobile.short-sideways-rows: Keep sideways-scrolling rows under half the phone screen
low | measure on the page | any / any

On phones, a row that scrolls sideways (promotions, suggested items, other secondary content) takes up less than half the screen height, and a page does not stack many of them. Tall rows fill the spot where people put their thumb to scroll down, so a downward swipe turns into a sideways move or opens an item by accident. A picture gallery on a detail page may be taller because it is central to the decision.

Check: At 390x844, measure every horizontally scrollable element that is not the main gallery of a detail page. Fail if any is taller than 50% of the viewport height.

Sources: https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/mobile-app-ux-trends
