# Home page and navigation: 46 rules

Read the contents list, then only the entries that fit the task: search this file for `### <id>`.

## Contents

- home.link-says-full-scope (high): Make each home page link say exactly where it leads
- home.say-what-makes-you-special (high): Say on the home page what makes you special
- home.show-range-of-offerings (high): Show the range of what you offer on the home page
- navigation.back-closes-overlay (high): Let the Back button close whatever is open on top
- navigation.back-returns-to-same-list-place (high): Return visitors to the same place in the list
- navigation.categories-at-top-level (high): Put the real categories in the menu, not one “Shop” item
- navigation.detail-page-path-links (high): Give every detail page links back up to its category
- navigation.no-native-select-menu (high): Do not use a plain drop-down box as the phone menu
- navigation.order-online-from-every-item (high): Let visitors order from every page showing an orderable item
- home.carousel-controls (medium): Give the rotating banner clear arrows and swipe
- home.carousel-rotation-pace (medium): Slow the rotating banner down and let visitors stop it
- home.date-fields-on-lodging-home-page (medium): Put date fields on a lodging site's home page
- home.featured-items-link-to-details (medium): Link every feature or offer shown on the home page
- home.first-screen-says-what-you-offer (medium): Say on the first screen what you offer
- home.no-popup-on-load (medium): Do not open a pop-up when a page loads
- home.order-again-for-returning-customers (medium): Give returning customers an “order again” row on the home page
- home.own-photos (medium): Use your own photos on the home page
- home.promotions-not-ad-like (medium): Make home page promotions look like part of the site
- home.static-sections-over-carousel (medium): Keep offers reachable outside the rotating banner
- navigation.back-to-results-link (medium): Add a “back to the list” link that keeps filters
- navigation.cart-link-top-right (medium): Put the cart link at the top right, easy to spot
- navigation.categories-not-too-thin (medium): Do not split a few items into many categories
- navigation.category-opens-list (medium): Send a category link straight to its list of items
- navigation.click-delivers-new-information (medium): Make every click lead to real new information
- navigation.consistent-header-everywhere (medium): Keep the menu in the same place on every page
- navigation.distinct-category-names (medium): Give categories names that do not overlap
- navigation.filters-not-narrow-categories (medium): Use filters, not extra categories, for variations of one thing
- navigation.highlight-current-section (medium): Mark the current section in the menu
- navigation.hover-menu-delay (medium): Open hover menus after a short delay
- navigation.icons-carry-text-labels (medium): Add words to icons used for navigation
- navigation.language-choice-unobtrusive (medium): Pick the language automatically and keep a switch in view
- navigation.links-look-like-links (medium): Make links look like links, the same way everywhere
- navigation.logo-links-home (medium): Put the logo top left and link it to the home page
- navigation.menu-group-size (medium): Keep each menu group to about ten choices
- navigation.one-card-one-link (medium): Make each picture card one link to one place
- navigation.parent-category-link (medium): Let visitors open a whole category from the menu
- navigation.sibling-categories-on-list (medium): Show the neighbouring categories on every list page
- navigation.subgroup-page-focus (medium): Lead a sub-group page with the sub-groups and their pictures
- home.popular-items-entry (low): Offer a “most popular” starting point
- navigation.browse-by-theme-or-occasion (low): Let visitors browse by occasion, use or recipient
- navigation.footer-link-groups (low): Sort footer links into a few named groups
- navigation.interlink-related-sections (low): Link related content and offers to each other
- navigation.no-link-to-current-page (low): Do not offer a link to the page already open
- navigation.offer-first-helper-links-after (low): List what you offer first in the menu, helper links after
- navigation.sale-list-entry (low): Give discounted items their own easy-to-find entry
- home.main-action-in-first-screen (low): Show the page's main action on the first screen

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. A check describes the whole test: on a live site run the read-only part and report the rest as not tested.

### home.link-says-full-scope: Make each home page link say exactly where it leads
high | judge | any / home

A home page link or button that opens a narrowed list (one category's new items, discounted items, a seasonal pick) names that whole scope in its own text, never one word that depends on a heading above it. Phone visitors read the button, not the heading, then take the short list they land on for everything the site has and leave. Linking only to the top-level categories avoids the problem altogether.

Check: For every link or button on the home page whose target is a filtered list or a sub-group, read its label alone, ignoring nearby headings and pictures. Fail if the label by itself does not name both the category and the narrowing (for example a one-word label, or “See more” under a “Sale” heading), or if a category picture leads to a discount-only list without saying so.

Sources: https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/inferring-product-catalog-from-homepage https://baymard.com/research-articles/mobile-app-ux-trends https://baymard.com/research-articles/mobile-homepage-provide-full-scope https://baymard.com/research-articles/mobile-homepage-usability https://baymard.com/research-articles/return-on-click-investment

### home.say-what-makes-you-special: Say on the home page what makes you special
high | judge | shop / home

The home page of a small brand does more than show products: it names the specific qualities that set the products and the brand apart, and it brings forward the policies visitors care about, such as delivery, returns and warranty. First-time visitors scroll the whole home page to judge whether the shop is worth their time, and they leave if nothing tells them why these products are different.

Check: Read the home page from top to bottom without opening other pages. Fail if you cannot name two concrete qualities of the products or the brand (a material, a feature, the way it is made) from what is written there, or if delivery and return terms are mentioned nowhere on the page.

Sources: https://baymard.com/research-articles/dtc-benchmark https://baymard.com/research-articles/dtc-users-informational-needs https://baymard.com/research-articles/new-research-consumables-subscription-services https://baymard.com/research-articles/new-research-direct-to-consumer

### home.show-range-of-offerings: Show the range of what you offer on the home page
high | read the content | any / home

A glance down the home page shows, with pictures, at least 40% of the kinds of things the site offers, and the ones shown are clearly different kinds, not several from one group. Visitors judge the whole offer from the home page and do not go looking for what they assume is not there. On phones, where the menu is closed, the categories also appear in the page content itself, not folded behind one “Categories” link.

Check: Count the site's categories (C) and how many of them appear on the home page as a featured category or through a featured item, each with an image (H); slides after the first one in a rotating banner do not count. Fail if H is less than 40% of C, or if C is 2 or more and everything featured comes from one category. Also fail if in the phone layout the categories sit only inside the menu or a collapsed block (plain text links in the page are enough there).

Sources: https://baymard.com/blog/conversion-audit https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/findability-vs-discoverability-ux https://baymard.com/blog/information-architecture-ux https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/ecommerce-homepage-ux https://baymard.com/research-articles/grocery-food-delivery-orders https://baymard.com/research-articles/inferring-product-catalog-from-homepage https://baymard.com/research-articles/mobile-ecommerce-search-and-navigation https://baymard.com/research-articles/mobile-homepage-usability

### navigation.back-closes-overlay: Let the Back button close whatever is open on top
high | measure on the page | any / any

Anything that opens over the page (an enlarged picture, a quick view, the phone menu, a filter panel, a pop-up) feels like a page of its own, so the browser's Back button closes it and leaves the visitor on the page underneath. Being thrown out to the page before that disorients people, and phone users rely on Back most because close marks are hard to hit.

Check: At 390px and 1280px width: record the URL, open each overlay in turn (gallery lightbox, quick view, menu panel, filter or sort panel, any dialog), then call history.back(). Pass if the overlay is closed and the same page is still shown; fail if the browser lands on the previously visited page or leaves the site.

Sources: https://baymard.com/research-articles/allow-navigation-across-reviews-from-reviewer-images https://baymard.com/research-articles/apparel-size-information https://baymard.com/research-articles/back-button-expectations https://baymard.com/research-articles/mobile-desktop-quick-views

### navigation.back-returns-to-same-list-place: Return visitors to the same place in the list
high | measure on the page | any / list, detail

When a visitor opens an item from a list and then goes back, the list reappears as they left it: same scroll position, same items loaded (including those added with a “load more” button), same filters and sort order. Being thrown to the top or losing the filters makes people search for their place again, which is slowest on phones, and many stop looking.

Check: At 390px and at 1280px width: on a list, apply a filter if there is one, load further items if possible, scroll to an item below the first screen, open it, then press the browser Back button. Fail if the opened item is not inside the viewport, if the extra loaded items are gone, or if the filter or sort choice has been reset.

Sources: https://baymard.com/blog/ecommerce-filter-ui https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/back-button-expectations https://baymard.com/research-articles/ecommerce-quick-views https://baymard.com/research-articles/mobile-commerce-design https://baymard.com/research-articles/mobile-desktop-quick-views https://baymard.com/research-articles/provide-comparison-features https://baymard.com/research-articles/return-same-place

### navigation.categories-at-top-level: Put the real categories in the menu, not one “Shop” item
high | read the content | any / any

The main menu shows the site's actual categories at its first level, so visitors grasp what is offered at a glance and can start browsing with one tap. A single generic entry such as “Shop” or “Products” that hides everything adds a step, most of all on phones, where some visitors close the menu again and give up on browsing.

Check: Read the nav section's first-level items, as shown in the phone menu. Fail if the site has 2 or more categories (tour types, product groups, service groups) and none of them is a first-level item, i.e. they are only reachable through one generic item.

Sources: https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/findability-vs-discoverability-ux https://baymard.com/blog/information-architecture-ux https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/ecommerce-navigation-best-practice https://baymard.com/research-articles/highlight-users-navigation-scope https://baymard.com/research-articles/main-navigation-product-categories

### navigation.detail-page-path-links: Give every detail page links back up to its category
high | measure on the page | any / detail

Each detail page shows, near the top, the path of categories the item belongs to, with every level a link. A visitor who arrived from a search engine or an advert can then go up one step and see similar items, not be stuck on the one page. Every category level is included; the home page and the item's own title can be left out to keep the path short.

Check: On each detail page at 1280px and 390px, look for a row of category links above the title. Fail if there is none, if it has no link to the item's own category list, or if a category level between the top category and the item is skipped.

Sources: https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/ecommerce-breadcrumbs https://baymard.com/research-articles/implementing-mobile-hierarchy-breadcrumbs

### navigation.no-native-select-menu: Do not use a plain drop-down box as the phone menu
high | measure on the page | any / any

The phone menu opens as its own panel that may fill the screen and lists many entries at once, and the thing that opens it looks like a button or link. A system select box shows only a handful of options in half the screen, is hard to scroll precisely and gets mistaken for a filter. Select boxes remain fine inside forms.

Check: At 390px width, look for a select element whose options are page or category names and whose change (or an adjacent go button) loads another page. Fail if such a select sits in the header or nav, or is the only route to the main pages. Also fail if the menu trigger is not a button or link element.

Sources: https://baymard.com/research-articles/mobile-dropdown-navigation

### navigation.order-online-from-every-item: Let visitors order from every page showing an orderable item
high | read the content | any / list, detail

When a business takes orders online, every page that presents something it sells (a menu, a product page, a seasonal feature) offers the way to order that thing right there. A browse-only section that shows the same items without any way to buy them, with ordering tucked behind a single easily missed link elsewhere, leaves new visitors stranded.

Check: If the site has online ordering, list every page that shows items with a price. Fail for each such page that has no add, order or book control and no link to ordering that specific item.

Sources: https://baymard.com/research-articles/grocery-site-ux-launch

### home.carousel-controls: Give the rotating banner clear arrows and swipe
medium | measure on the page | any / home, list, detail

A banner with several slides has previous and next controls at its left and right edges that stand out against the picture and are easy to hit; a row of small dots alone is not enough. On phones a sideways swipe changes the slide as well, since that is the gesture people try first.

Check: For each banner with 2 or more slides: at 1280px, fail if there is no visible previous and next control at the two sides of the banner, or if the only control is a row of dots. At 390px, simulate a horizontal swipe on the slide and fail if the slide does not change.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/page-control-ui https://baymard.com/research-articles/desktop-ux-ecommerce https://baymard.com/research-articles/ecommerce-homepage-ux https://baymard.com/research-articles/homepage-carousel

### home.carousel-rotation-pace: Slow the rotating banner down and let visitors stop it
medium | measure on the page | any / home, detail

On wide screens a rotating banner stays 5 to 7 seconds on each slide (up to about 10 when a slide carries more text), pauses while the pointer is over it and stops for good once the visitor changes a slide by hand. On phones it does not rotate by itself at all, because there is no pointer to show that someone is reading, and a slide that changes under the finger opens the wrong page.

Check: At 1280px, time the gap between automatic slide changes and fail if it is under 5 seconds; rest the pointer on the banner and fail if it still changes; click a control and fail if automatic rotation starts again afterwards. At 390px, leave the page untouched for longer than 10 seconds and fail if the slide changes.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/page-control-ui https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/ecommerce-homepage-ux https://baymard.com/research-articles/ecommerce-navigation-best-practice https://baymard.com/research-articles/grocery-food-delivery-orders https://baymard.com/research-articles/homepage-carousel https://baymard.com/research-articles/mobile-ecommerce-search-and-navigation

### home.date-fields-on-lodging-home-page: Put date fields on a lodging site's home page
medium | read the content | tour / home

A hotel, guesthouse or camp site lets visitors enter their dates directly on the home page, in its upper part, instead of offering only a “book now” button that gets lost among the pictures. A compact version with just the arrival and departure dates is enough for a small property, with the remaining choices opening once a date field is used.

Check: On the home page of a lodging site, look in the first two sections for a form that has date fields. Fail if the only way to check availability from the home page is a button or a menu link.

Sources: https://baymard.com/research-articles/new-research-travel-accommodations https://baymard.com/research-articles/travel-accommodations-booking-search https://baymard.com/research-articles/travel-site-ux-best-practices

### home.featured-items-link-to-details: Link every feature or offer shown on the home page
medium | read the content | any / home

Whenever the home page names a feature, service, example or customer that has a fuller page of its own, that block leads straight to it, through a visible link or by being clickable as a whole. Intrigued visitors click right where they read about it; when nothing happens, most never reach the page through the menu.

Check: For each home page block (card, feature tile, highlight) whose title matches the title of another page on the site, fail if the block has no link to that page.

Sources: https://baymard.com/research-articles/new-research-digital-subscription-services

### home.first-screen-says-what-you-offer: Say on the first screen what you offer
medium | judge | any / home

As soon as the home page opens, visitors can tell what the business is and what it sells or does, from what the first screen shows. Newcomers otherwise have to dig through the site just to learn what kind of place it is.

Check: Look at the first screen of the home page at 390px and at 1280px width without scrolling. Fail if a reviewer who does not know the business cannot say within about five seconds what it offers (which kind of products, tours or services).

Sources: https://baymard.com/blog/user-centered-design https://baymard.com/research-articles/new-research-direct-to-consumer

### home.no-popup-on-load: Do not open a pop-up when a page loads
medium | measure on the page | any / any

No dialog covers the page by itself when a visitor arrives, whether it is for a newsletter, a discount, a survey or a contest. Nearly everyone closes such a box by reflex without reading it and thinks less of the site for the interruption, so even a useful message is lost. A dialog is fine when it opens because the visitor clicked something.

Check: Load the home page, a list page and a detail page fresh at 1280px and 390px, then wait and scroll to the bottom without clicking anything. Fail if a dialog or overlay that covers page content appears. A language or country choice shown at 390px is not judged here but by navigation.language-choice-unobtrusive.

Sources: https://baymard.com/blog/conversion-audit https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/split-testing https://baymard.com/blog/ux-design-examples https://baymard.com/blog/ux-statistics https://baymard.com/blog/website-usability https://baymard.com/research-articles/avoid-these-ecommerce-graphics https://baymard.com/research-articles/ecommerce-homepage-ux https://baymard.com/research-articles/grocery-site-ux-launch https://baymard.com/research-articles/live-chat-usability-issues https://baymard.com/research-articles/native-mobile-apps-launch https://baymard.com/research-articles/responsive-upscaling

### home.order-again-for-returning-customers: Give returning customers an “order again” row on the home page
medium | read the content | shop, restaurant / home

On sites where people buy the same things over and over (food orders, groceries, everyday supplies), a signed-in returning customer finds their past purchases near the top of the home page under a plain label such as “Order again”. Each entry has a picture, a short name and a button that adds it to the cart and lets the amount be changed; a bare reorder link gets overlooked. New visitors see popular items and categories in that place instead.

Check: For a shop or restaurant with customer accounts and online ordering, read the home page sections. Fail when no section shows a signed-in customer's earlier purchases with pictures and an add control, or when that section comes only after several promotional sections.

Sources: https://baymard.com/research-articles/grocery-food-delivery-orders https://baymard.com/research-articles/grocery-site-ux-launch

### home.own-photos: Use your own photos on the home page
medium | judge | any / home

The home page leads with the business's own photography showing what it sells in real use or in its real setting, not stock pictures or bare cut-out shots alone. A distinctive, well-made first screen sets the tone for the visit and makes people more willing to stay and come back.

Check: Look at the pictures in the home page's first screen and its main sections. Fail if every one is a generic stock photo or a plain cut-out on a blank background, and none shows this business's own products, place, people or service in use.

Sources: https://baymard.com/blog/conversion-audit https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/website-usability https://baymard.com/research-articles/ecommerce-homepage-ux

### home.promotions-not-ad-like: Make home page promotions look like part of the site
medium | judge | any / home

A promotion near the top of the home page uses the site's own fonts, colours and backgrounds without a boxed-in frame, and features a particular item, category or seasonal offer, not a loud site-wide discount or contest slogan. Whatever looks like an advert is treated as one: it sours the first impression and hides the overview of what the site offers, most of all on a phone screen.

Check: Look at the first screen of the home page at 1280px and 390px. Fail if a promotion there has its own border or a style that clashes with the rest of the page, if its headline shouts a general discount or contest without showing a specific item or category, or if promotions fill the first screen so that no category or offer overview is visible.

Sources: https://baymard.com/blog/conversion-audit https://baymard.com/blog/ux-design-examples https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/avoid-these-ecommerce-graphics https://baymard.com/research-articles/ecommerce-homepage-ux https://baymard.com/research-articles/mobile-app-ux-trends

### home.static-sections-over-carousel: Keep offers reachable outside the rotating banner
medium | read the content | any / home

Promotions work best as ordinary sections stacked down the home page, which visitors reach simply by scrolling. If a rotating banner is used anyway, its first slide carries what matters to most visitors and nothing is reachable through a slide alone, because most people click away or scroll on before a second slide appears.

Check: If the home page has a rotating banner (carousel or slider section) with 2 or more slides, take each slide's link target and check that the same target is also linked from the menu or from another home page section. Fail if any target can be reached only from a slide.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/ecommerce-homepage-ux https://baymard.com/research-articles/ecommerce-navigation-best-practice https://baymard.com/research-articles/homepage-carousel https://baymard.com/research-articles/inferring-product-catalog-from-homepage https://baymard.com/research-articles/mobile-ecommerce-search-and-navigation

### navigation.back-to-results-link: Add a “back to the list” link that keeps filters
medium | measure on the page | any / detail

Beside the category path, a detail page offers a link back to the exact list the visitor came from, with filters, sorting and search words still applied. A plain category link drops those choices, so people who had narrowed the list have to start again.

Check: Only when list pages have filters, sorting or search. Apply a filter on a list page, open an item, and look on the detail page for a link back to the results: fail if there is none, or if following it shows the list without the filter that was applied.

Sources: https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/ecommerce-breadcrumbs

### navigation.cart-link-top-right: Put the cart link at the top right, easy to spot
medium | measure on the page | shop / any

The link to the cart sits at the upper right of the header on every page, as a clear icon or button with good contrast and space around it, showing how many items it holds. A plain text link, or a cart squeezed among other links, gets overlooked.

Check: At 1280px and at 390px width, find the cart link in the header. Fail if it is missing on any page outside checkout, is not in the right-hand third of the header, is text only without an icon or button shape, or shows no item count once something is in the cart.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/ux-design-examples

### navigation.categories-not-too-thin: Do not split a few items into many categories
medium | read the content | any / home, list

Each category at the lowest level holds a worthwhile number of items, about 10, so opening it is worth the click. A small catalogue uses fewer, fuller categories rather than many groups of one or two items: thin categories frustrate visitors just as overloaded ones overwhelm them.

Check: Count the items in each lowest-level category. Fail if any holds fewer than 10 items while the site has more such categories than its total item count divided by 10, rounded up (25 items allow at most 3 categories, 8 items at most 1).

Sources: https://baymard.com/blog/ecommerce-ux-best-practices

### navigation.category-opens-list: Send a category link straight to its list of items
medium | read the content | any / list

On a small catalogue, choosing a category in the menu opens the list of its items at once. An in-between page that only offers sub-groups to pick from adds clicks, gets mistaken for the list itself, and wears visitors out before they have looked at a single item. Guides and inspiration that such a page would carry belong on the home page, the detail pages or a page of their own.

Check: For each category linked from the menu, read its target page. Fail if that page shows no items, only links or cards leading to sub-groups, when the site has fewer than 25 items in total or those sub-groups hold fewer than 10 items each.

Sources: https://baymard.com/blog/ecommerce-category-page https://baymard.com/research-articles/dtc-avoid-intermediary-category-pages https://baymard.com/research-articles/dtc-benchmark https://baymard.com/research-articles/ecommerce-sub-category-pages

### navigation.click-delivers-new-information: Make every click lead to real new information
medium | read the content | any / home, list, detail

Every link and button opens something clearly worth more than its teaser promised. A learn-more or offer link leads to real detail, and the page it opens neither repeats what was already visible nor demands yet another click to reach the point, such as the price. Visitors weigh each click against what it brings, and after a few poor returns they stop exploring or leave.

Check: For each link from a card, banner or teaser to another page, compare the target page's content with the teaser. Fail if the target adds fewer than about 50 new words and no new facts (price, dates, details, pictures), or if it holds little more than another link onward.

Sources: https://baymard.com/research-articles/return-on-click-investment

### navigation.consistent-header-everywhere: Keep the menu in the same place on every page
medium | read the content | any / any

The header, the menu and its items look the same and sit in the same place on every page, and similar elements are styled alike throughout, so visitors learn the layout once and never hunt for the way around. A shop checkout may deliberately slim the header down.

Check: Compare the nav section across all pages. Fail if any page outside checkout lacks it, places it differently, or shows a different set or order of first-level items.

Sources: https://baymard.com/blog/ux-design-principles https://baymard.com/blog/website-usability

### navigation.distinct-category-names: Give categories names that do not overlap
medium | judge | any / home, list

Category names are clear and distinct, so a visitor can tell where an item lives without guessing between two labels that could both fit. They are short and use the words customers themselves say and search for, not in-house or invented terms.

Check: List all category labels side by side. For each pair ask: could a typical item reasonably belong under both? Fail when a pair overlaps, when a label is vague (for example “Other”, “More”, “Special”), or when a label is an in-house or made-up term a customer would not use when searching.

Sources: https://baymard.com/blog/ecommerce-category-page https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/apparel-and-accessories-quantitative-ux-insights-2026 https://baymard.com/research-articles/implementing-mobile-hierarchy-breadcrumbs

### navigation.filters-not-narrow-categories: Use filters, not extra categories, for variations of one thing
medium | judge | any / list

Items of the same kind that differ by one trait (brand, style, fit, shape, sub-type) sit together in one list, and that trait is offered as a filter, not as separate categories. Split into small silos they cannot be compared side by side, and visitors conclude an item does not exist when it sits in the neighbouring category. A popular filter value may still be promoted like a category, as long as its link opens the shared list with that filter switched on.

Check: List the categories and sub-categories with their item counts. Fail when two of them hold the same kind of item, described by the same traits, and differ only by one trait such as brand, style or sub-type. Look first at categories holding fewer than 10 items: a very small category is a pointer to this problem, not proof of it.

Sources: https://baymard.com/blog/conversion-audit https://baymard.com/blog/ecommerce-category-page https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/information-architecture-ux https://baymard.com/blog/user-centered-design https://baymard.com/research-articles/ecommerce-navigation-best-practice https://baymard.com/research-articles/ecommerce-over-categorization https://baymard.com/research-articles/implementing-mobile-hierarchy-breadcrumbs https://baymard.com/research-articles/mobile-ecommerce-search-and-navigation https://baymard.com/research-articles/sales-filter-based-category

### navigation.highlight-current-section: Mark the current section in the menu
medium | measure on the page | any / any

On list and detail pages the menu item for the section the visitor is in looks clearly different from every other item, and it stays a working link. People who land deep inside the site from a search engine or an advert check the menu to see where they are, even when a category path is shown.

Check: Open a list page and a detail page at 1280px, and open the menu on them at 390px. Compare the computed style (colour, weight, underline, background) of the first-level menu item that owns the page with its siblings. Fail if it is the same, if more than one item carries the highlight style, or if the highlighted item is no longer a link.

Sources: https://baymard.com/blog/ux-design-principles https://baymard.com/blog/website-usability https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/ecommerce-navigation-best-practice https://baymard.com/research-articles/highlight-users-navigation-scope https://baymard.com/research-articles/mobile-ux-ecommerce

### navigation.hover-menu-delay: Open hover menus after a short delay
medium | measure on the page | any / any

A submenu that opens when the pointer rests on a menu item waits 300 to 500 milliseconds before it appears. Without that pause it flashes open every time the pointer merely crosses the menu on its way somewhere else, and neighbouring submenus open by accident while the visitor is aiming at a sub-item.

Check: Only when the menu has a second level that opens on hover. At 1280px, move the pointer onto a parent item and measure the time until its submenu becomes visible: fail if it is under 300 ms or over 500 ms. Also sweep the pointer across the whole menu bar in under 300 ms and fail if any submenu opens.

Sources: https://baymard.com/research-articles/dropdown-menu-flickering-issue https://baymard.com/research-articles/ecommerce-navigation-best-practice https://baymard.com/research-articles/product-finding-2024-launch

### navigation.icons-carry-text-labels: Add words to icons used for navigation
medium | measure on the page | any / any

Navigation and category links show a text label, not an icon alone. On a site people visit only now and then nobody learns what each icon stands for, and a name that appears only on mouse-over is out of reach on touch screens. The layout looks cleaner without words but takes more effort to use.

Check: At 390px and 1280px, list the links and buttons in the nav, category lists and toolbars whose visible content is only an icon or image (no visible text; a title attribute or tooltip does not count). Fail each one, except the conventional search magnifier and menu icon.

Sources: https://baymard.com/research-articles/false-simplicity https://baymard.com/research-articles/names-accessibility https://baymard.com/research-articles/use-icons-in-the-account-dashboard

### navigation.language-choice-unobtrusive: Pick the language automatically and keep a switch in view
medium | measure on the page | any / any

A site with more than one language or country version opens straight in the most likely one and shows a small switch in the header or footer. On wide screens the choice is never asked through a pop-up, which visitors close unread as if it were an advert or a newsletter box. On phones, if a pop-up is used at all, it fills most of the screen (about 70% or more) and shows flags so its purpose is obvious.

Check: Only when the site has 2 or more languages or country versions. Load the home page fresh at 1280px: fail if a dialog asks for language or country, or if no language switch is visible in the header or footer. At 390px, fail if such a dialog covers less than 70% of the viewport or shows no flag images.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/research-articles/ecommerce-homepage-ux

### navigation.links-look-like-links: Make links look like links, the same way everywhere
medium | measure on the page | any / any

Links inside text are underlined and share one distinct colour (blue is recognised fastest), and the same link style is used on every page so visitors learn it once. Menus and other lists made up only of links may drop the underline as long as their colour stays consistent. Colour is never the only cue, because colour-blind visitors cannot rely on it, and nothing that is not a link borrows the link style: no underlined plain text, no plain words in the link colour.

Check: For every a element inside a paragraph or list item that also holds plain text, read its computed style: fail if it has no underline and differs from the surrounding text by colour only, or does not differ at all. Across pages, fail if such links use more than one combination of colour and underline. Fail any non-link text that is underlined or uses the link colour.

Sources: https://baymard.com/blog/website-usability https://baymard.com/research-articles/accessibility-benchmark-launch https://baymard.com/research-articles/formatting-links-for-usability https://baymard.com/research-articles/highlighting-text-online https://baymard.com/research-articles/links-accessibility https://baymard.com/research-articles/links-hover-state

### navigation.logo-links-home: Put the logo top left and link it to the home page
medium | measure on the page | any / any

On every page the logo sits in the top left corner and leads to the home page, which is how visitors expect to start over. It has clear space around it so it is not tapped by mistake, for instance in the middle of a form, and works best when the name in text is part of it.

Check: At 1280px and at 390px width on every page: fail if the logo is not in the left part of the header, is not a link to the home page, or another tappable element lies within 2 mm of it.

Sources: https://baymard.com/blog/ux-design-examples https://baymard.com/blog/website-usability

### navigation.menu-group-size: Keep each menu group to about ten choices
medium | read the content | any / any

No single level of the menu, and no list of categories on a page, asks visitors to pick among more than about ten options at once; a longer list is split into named groups. Long lists feel cluttered, and on a phone they are the hardest to take in because they have to be scrolled.

Check: Count the items in each menu level and in each section that lists categories. Fail when one group holds more than 10 items with no sub-headings dividing it.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/ecommerce-navigation-best-practice

### navigation.one-card-one-link: Make each picture card one link to one place
medium | measure on the page | any / home, list

A card made of a picture, a title, a line of text and perhaps a button is one link: the whole card can be clicked, leads to a single page and reacts as one piece when the pointer is over any part of it. Where one block really offers several destinations, each gets its own clearly bordered or divided area. On phones, with no pointer to give hints, every visual block is a single tap target the same size as the block.

Check: For each card in the home page and list sections, collect the link targets inside its visual box. Fail if one box holds 2 or more different targets with no border, divider or separate button marking them off (at 390px any box with 2 or more targets fails), if the clickable area is smaller than the box (for example only the title is a link), or if at 1280px hovering the picture does not also switch on the hover style of the title.

Sources: https://baymard.com/blog/website-usability https://baymard.com/research-articles/ecommerce-homepage-ux https://baymard.com/research-articles/hit-areas-in-visual-elements

### navigation.parent-category-link: Let visitors open a whole category from the menu
medium | measure on the page | any / any

When a menu category has sub-items, the category as a whole can still be opened: on wide screens its name is itself a link, and in the phone menu the first sub-item is an explicit “view all” entry that names the category. Visitors who are not yet sure what they want start broad and narrow down later; a bare heading does not tell them it can be tapped.

Check: Only when the menu has a second level. At 1280px, fail if the name of a parent category in an open submenu is plain text, not a link. At 390px, open each submenu and fail if its first entry is not a link to the whole category whose label has a word meaning “all” together with the category name (the category name alone does not count, nor does such an entry placed lower down).

Sources: https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/ecommerce-navigation-best-practice https://baymard.com/research-articles/mass-merchant-best-practices https://baymard.com/research-articles/mobile-main-nav-view-all https://baymard.com/research-articles/mobile-ux-ecommerce

### navigation.sibling-categories-on-list: Show the neighbouring categories on every list page
medium | measure on the page | any / list

A list page for one category also shows the other categories on the same level, with the current one marked, so visitors can step sideways without climbing back up. Seeing the neighbours also tells them what the current category does and does not contain, which matters most to people who arrived from a search engine or a shared link.

Check: Only when the site has 2 or more categories on the same level. At 1280px and 390px, open each category's list page and fail if the names of its sibling categories are not visible as links on the page without opening a menu, i.e. only the item list, the filters and upward links (category path, back) are there.

Sources: https://baymard.com/research-articles/sibling-categories

### navigation.subgroup-page-focus: Lead a sub-group page with the sub-groups and their pictures
medium | measure on the page | any / list

Where a large category keeps a page whose job is choosing a sub-group, the sub-groups are the first and most prominent content, each with its name and a small picture that identifies the kind of item inside and is not mere decoration. Promotions and extra content come below them (on phones a tall banner must not push the sub-groups off the first screen), and a “view all” link lets visitors skip the choice and see the whole category.

Check: Only when a category page lists sub-groups, not items, on a site with 25 or more items whose sub-groups hold 10 or more items each. At 1280px and 390px, fail if the first sub-group link is not visible on the first screen, if anything other than the page heading and category path comes before the sub-groups, if a sub-group has no picture, or if no link leads to a list of all items in the category.

Sources: https://baymard.com/blog/ecommerce-category-page https://baymard.com/research-articles/ecommerce-navigation-best-practice https://baymard.com/research-articles/ecommerce-sub-category-pages https://baymard.com/research-articles/mobile-app-ux-trends

### home.popular-items-entry: Offer a “most popular” starting point
low | read the content | any / home

A site that newcomers do not know yet gives them an easy way in through its most popular items, for example a best-sellers section on the home page or an entry in the menu. People unsure where to begin like to start with what others choose, and those items introduce the rest of the range.

Check: Fail if the site has 6 or more items and neither the home page nor the nav has a section or link that features the most popular or best-selling items, recognisable by its label or by a flag on the items.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices

### navigation.browse-by-theme-or-occasion: Let visitors browse by occasion, use or recipient
low | judge | shop, tour, restaurant / home, list

Besides the ordinary categories, the site offers a few ways to browse by theme: an occasion or season, a use, a type of person or a gift recipient, as curated lists, guides or a short finder. Visitors who are not experts think in such themes rather than product attributes, and without them they struggle to find a fitting item.

Check: Look at the menu, home page and list pages. Fail if a site with more than about 20 items offers no themed entry point at all (by occasion, season, use, traveller type or recipient) and every path is organised by item type alone.

Sources: https://baymard.com/research-articles/mobile-ecommerce-search-and-navigation

### navigation.footer-link-groups: Sort footer links into a few named groups
low | read the content | any / any

When the footer holds more than a handful of links, they are sorted into groups of related links, each under a short heading and visibly set apart from the next, and no two groups overlap in meaning. Visitors then read a few headings, not every link, to find things such as help or company details. A footer with only about seven links can do without groups.

Check: Count the links in the footer section. Fail if there are more than 7 and they are not divided into at least 2 groups that each have a heading. A reviewer also fails it when links for customers (help, delivery) share a group with links meant for another audience (partners, resellers).

Sources: https://baymard.com/research-articles/footer-links-ecommerce

### navigation.interlink-related-sections: Link related content and offers to each other
low | read the content | any / any

Content sections are linked wherever they relate: a guide or article points to the items it discusses, and an item's page points to the guide that helps choose it. Without such links many visitors never leave the corner of the site where they arrived.

Check: For each text, guide or blog page, fail if it mentions items or categories of the site but links to none of them; for each list or detail page that has a related guide, fail if it does not link to that guide.

Sources: https://baymard.com/blog/ux-design-examples https://baymard.com/blog/website-usability

### navigation.no-link-to-current-page: Do not offer a link to the page already open
low | measure on the page | any / any

A link that points to the page being viewed loses its link styling and hover effect and does nothing when clicked, so a visitor is not puzzled by a page that merely reloads. Styling that entry as the current position shows visitors where they are. On list and detail pages the first-level main-menu item that owns the page is the exception: it follows the current-section rule, stays highlighted and stays a link.

Check: On every page, find links whose target is the current URL. On list and detail pages leave out the first-level main-menu item that owns the page (judged by the current-section rule); on other pages no link is exempt. Fail if such a link looks and behaves like the other links around it (same style, hover effect, reloads the page when clicked).

Sources: https://baymard.com/blog/website-usability

### navigation.offer-first-helper-links-after: List what you offer first in the menu, helper links after
low | read the content | any / any

In the menu the categories of what the site offers come first and look like the main choices. Helper entries such as sign-in, order tracking, help or locations follow, ideally under a divider and in a smaller or lighter style, so a visitor who opens the menu on a phone is not met by a jumble of equal-looking options and closes it again.

Check: Read the nav section's first-level items in order, as shown in the phone menu. Only these kinds count as helper items: sign-in, account, help, order tracking, locations. Fail if one of them comes before the last category item; any other item, such as a home link, is ignored.

Sources: https://baymard.com/blog/information-architecture-ux https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/main-navigation-product-categories

### navigation.sale-list-entry: Give discounted items their own easy-to-find entry
low | read the content | shop, tour, service / any

When a site has items on sale, a “Sale” or “Deals” entry in the main menu or on the home page leads straight to them, because some visitors look for bargains before anything else. The entry opens the normal list with a sale filter switched on, which can be removed to see everything, not a separate category that visitors may take for the full range.

Check: Count items that have a discounted or crossed-out price. If there are 3 or more, fail when neither the nav section nor the home page links to a list of discounted items, or when that link leads to a separate category instead of a list with a removable sale filter.

Sources: https://baymard.com/research-articles/sales-filter-based-category

### home.main-action-in-first-screen: Show the page's main action on the first screen
low | judge | any / home

On a home or landing page the first screen shows, next to what is offered, the main action the page exists for (sign up, start a trial, search, book) or an obvious start of it. People do scroll, but the first screen gets more attention than everything below it, so an action that starts lower is seen by fewer visitors.

Check: Open the first-screen capture at 1280px and at 390px, taken before any scrolling. Find the page's main action: the one its sections and buttons lead to most often. Report a width where no control for it is visible in the first screen; a control that sits only inside a closed menu, or in a bar that appears after scrolling, does not count. A first screen that is itself the start of the action, such as a search field or a booking form, passes. Say how far down the first such control starts. The sources show where attention goes, not a threshold, so treat this as a lead to weigh with the rest of the page.

Sources: https://www.nngroup.com/articles/scrolling-and-attention/ https://www.nngroup.com/articles/page-fold-manifesto/
