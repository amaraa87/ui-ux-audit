# Lists, filters and sorting: 49 rules

Read the contents list, then only the entries that fit the task: search this file for `### <id>`.

## Contents

- list.filter-by-what-it-must-fit (high): Let visitors filter accessories by what they must fit
- list.filter-pick-several-options (high): Let visitors tick several options in one filter
- list.item-has-picture (high): Give every list item a picture
- list.item-shows-price (high): Show the price on every list item
- list.one-item-per-product (high): List each product once, with its versions inside
- list.package-terms-on-each-option (high): Show commitment, inclusions and price on every plan
- list.same-facts-on-every-item (high): Show the same facts on every item in a list
- list.add-button-becomes-quantity (medium): Turn the add button into a quantity control once used
- list.back-undoes-filter-sort (medium): Make Back undo the last filter or sort choice
- list.badges-few-and-meaningful (medium): Use badges sparingly and only where they tell items apart
- list.compare-feature-for-spec-items (medium): Let visitors compare similar items side by side
- list.empty-filter-result-has-way-back (medium): Never leave visitors on an empty filtered list
- list.filter-by-what-items-show (medium): Let visitors filter by every fact shown on list items
- list.filter-shows-match-counts (medium): Show how many items each filter option leaves
- list.filters-for-long-lists (medium): Give long lists filters for price, rating, colour, size, brand
- list.first-items-show-the-range (medium): Let the first items show the full range
- list.first-picture-shows-what-is-sold (medium): Make the first picture show exactly what is offered
- list.item-extra-actions-kept-apart (medium): Keep extra buttons apart from a list item's main link
- list.item-info-easy-to-tell-apart (medium): Make each fact on a list item look distinct
- list.item-several-pictures (medium): Let visitors flip through three or more pictures per list item
- list.item-shows-its-versions (medium): Show on the list item which versions exist
- list.item-title-says-what-it-is (medium): Make each list title say what the item is
- list.items-shown-at-once (medium): Show enough items at once, then a “load more” button
- list.key-facts-on-items (medium): Put one to three deciding facts on each list item
- list.long-filter-option-lists-searchable (medium): Add a search box and a logical order to long filters
- list.map-beside-list-of-places (medium): Show a map next to a list of places
- list.mark-unavailable-on-list-items (medium): Mark sold-out items already in the list
- list.no-promo-above-or-inside-list (medium): Keep promotions out of the top and middle of a list
- list.photo-and-duration-on-list-items (medium): Show a photo and the duration on each list item
- list.plain-filter-words (medium): Name filters in customers' everyday words
- list.price-per-unit (medium): Show the price per unit when amounts differ
- list.range-slider-done-right (medium): Make price sliders precise, or use typed fields
- list.rating-sort-weights-count (medium): Sort by rating using both the score and how many rated
- list.rating-with-count (medium): Show the number of ratings next to the average
- list.set-contents-in-item-text (medium): Name what a set contains, and how many, on the list item
- list.show-applied-filters (medium): Show the active filters above the list, each removable
- list.show-filtered-value-on-items (medium): Show the value visitors filtered or sorted by on each item
- list.size-filter-first-and-open (medium): Put the size filter at the top and keep it open
- list.size-filter-grouped (medium): Group size filter options by size type, with headings
- list.sort-options (medium): Offer sorting by price, rating, best-selling and newest
- list.whole-item-one-click-area (medium): Make the whole list item one clickable area
- list.compare-table-show-differences (low): Let the comparison table hide rows that are identical
- list.mark-items-in-cart (low): Mark list items that are already in the cart
- list.promote-key-filter-above-list (low): Put the one deciding filter as shortcuts above the list
- list.row-layout-for-fact-heavy-items (low): Use wide rows for items compared on many facts
- list.sale-filter (low): Let shoppers filter for discounted items
- list.show-total-count (low): Show how many items the list holds
- list.thematic-filters (low): Let visitors filter by use, occasion or style
- list.total-count-follows-filters (low): Update the item count when a filter changes the list

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. A check describes the whole test: on a live site run the read-only part and report the rest as not tested.

### list.filter-by-what-it-must-fit: Let visitors filter accessories by what they must fit
high | read the content | shop / list, detail

Where items only work with something the visitor already owns (cases, chargers, spare parts, refills), the list can be narrowed by that thing: its model name, or the deciding size or fitting written in plain words. A brand filter is not enough, because one brand's models differ and other makers' parts fit too. A detail page states plainly which models the item fits.

Check: Find categories whose items describe compatibility (fits, works with, size for a device). Fail if the list offers no filter by the target model or by the deciding size, or if the only related filter is brand; also fail if such an item's detail page names no compatible models or sizes.

Sources: https://baymard.com/research-articles/ecommerce-compatibility-databases https://baymard.com/research-articles/macys-filtering-experience

### list.filter-pick-several-options: Let visitors tick several options in one filter
high | measure on the page | any / list

Inside one filter group a visitor can choose several options together and gets the items that match any of them, while choices made in different groups must all hold at once. The options look like checkboxes so it is plain that more than one can be picked.

Check: In each filter group with 2 or more options, select one option and then a second. Fail if the first one is switched off, if the group disappears, or if the list then holds fewer items than either option gives alone. Also fail when the options are radio buttons or a single-choice dropdown.

Sources: https://baymard.com/blog/ecommerce-filter-ui https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/research-articles/allow-applying-of-multiple-filter-values https://baymard.com/research-articles/current-state-product-list-and-filtering https://baymard.com/research-articles/macys-filtering-experience

### list.item-has-picture: Give every list item a picture
high | read the content | any / list, home

Every item in a list has a picture. Visitors give pictures most of their attention when scanning a list, and an item without one looks unfinished and is mostly ignored.

Check: For each list, count the items whose images field is empty or holds only a placeholder. Fail if the count is above 0.

Sources: https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/research-articles/product-listing-information

### list.item-shows-price: Show the price on every list item
high | read the content | any / list, home

Every list item shows its price, and shows it all the time: not only in the cart, on the detail page or after pointing at the item. Visitors judge and compare on price, and many pass over an item that keeps it back.

Check: For each list, count the items whose card displays no price: the price field is empty, the list section is set to hide prices, or the price is replaced by a prompt to open the item or the cart. Fail if the count is above 0.

Sources: https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/research-articles/event-ticketing-ux-research-launch https://baymard.com/research-articles/product-listing-information https://baymard.com/research-articles/return-on-click-investment https://baymard.com/research-articles/tours-and-experiences-launch https://baymard.com/research-articles/travel-site-ux-best-practices

### list.one-item-per-product: List each product once, with its versions inside
high | read the content | any / list

A thing offered in several colours, sizes or finishes appears once in the list, with its versions indicated on that single item, instead of one entry per version. Separate entries clutter the list, hide how many different things there really are, and make a wanted version hard to find, on phones most of all.

Check: Within one list, compare item titles after removing colour, size and finish words, and compare product group ids where present. Fail when 2 or more separately listed items are the same apart from such a word or share a group id.

Sources: https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/research-articles/combine-variations-one-list-item https://baymard.com/research-articles/current-state-product-list-and-filtering https://baymard.com/research-articles/mobile-interactive-color-swatches

### list.package-terms-on-each-option: Show commitment, inclusions and price on every plan
high | read the content | service, shop / list

In a list of plans, packages or memberships, each option shows without extra clicks how long the commitment lasts, the recurring price and the main things included, and every feature it names can be explained in place. Visitors take anything left unstated as not offered, and having to expand each option or leave the list to confirm a term makes many give up.

Check: For each item in a list of plans or packages, look for its commitment length, its recurring price and its included features. Fail when any of the three is missing, or when it becomes visible only after expanding a collapsed panel.

Sources: https://baymard.com/research-articles/telco-ux-research

### list.same-facts-on-every-item: Show the same facts on every item in a list
high | read the content | any / list

Similar items in one list display the same set of facts. When a fact is unknown for some items, it is either left off every item or those items say plainly that it is not available. Visitors tend to dismiss an item that lacks a fact its neighbours show, and then think the site has less to offer than it does.

Check: Within one list, for each attribute displayed on at least one item, count the items of the same type that display it. Fail if some but not all of them do, unless the remaining items show an explicit “not available” note for that attribute.

Sources: https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/research-articles/b2b-electronic-components-machinery-launch https://baymard.com/research-articles/contextual-list-item-information https://baymard.com/research-articles/ecommerce-compatibility-databases https://baymard.com/research-articles/list-item-design-ecommerce https://baymard.com/research-articles/mass-merchant-best-practices

### list.add-button-becomes-quantity: Turn the add button into a quantity control once used
medium | measure on the page | shop, restaurant / list

Where customers usually put many items into one order (groceries, a restaurant menu), each list item carries its own add button so people can order without opening every detail page. Once the item is in the cart, that button turns into a minus / amount / plus control, ideally with a number that can be typed. Visitors then see at a glance what they have already chosen and can change the amount on the spot; a small text note that the item is in the cart is easily missed, on phones most of all.

Check: At 390px width, on a list page with add buttons, press one item's add button. Fail if the item afterwards still shows the same plain add button, or only a small text note, instead of a control that shows the current amount with buttons to lower and raise it.

Sources: https://baymard.com/research-articles/grocery-add-to-cart-buttons https://baymard.com/research-articles/grocery-site-ux-launch

### list.back-undoes-filter-sort: Make Back undo the last filter or sort choice
medium | measure on the page | any / list

Each filter or sort choice counts as a new view: Back steps to the previous state of the list, and the controls on screen change with it so the shown filters and sort order always match the items listed. When filtering happens in a separate panel, Back inside the panel just closes it.

Check: On a list page with filters or sorting, apply two choices one after another (two filters, or a filter and a sort order), then call history.back() once. Pass if only the last choice is undone and both the items and the visible control state (ticked boxes, chips, sort label) reflect that. Fail if the browser leaves the list, or if the items change while the controls still show the old state.

Sources: https://baymard.com/research-articles/back-button-expectations https://baymard.com/research-articles/macys-filtering-experience

### list.badges-few-and-meaningful: Use badges sparingly and only where they tell items apart
medium | read the content | any / list, home

A small label on a list item (“New”, “Sale”, “Best seller”) earns its place only when it sets that item apart and would change what a visitor does. When most items carry one, or every item in a list has the same one, people stop seeing them. Label text is one or two plain, familiar words, and scarcity labels such as “Low stock” appear only while that is actually true.

Check: For each list, count the items carrying each badge label. Fail if one label is on every item, or if more than half of the items carry any badge. Fail a scarcity label that is fixed text rather than driven by real stock or availability data. Flag labels longer than two words, or using campaign or made-up names, for human review.

Sources: https://baymard.com/blog/badge-ui https://baymard.com/blog/ux-audit-checklist-template

### list.compare-feature-for-spec-items: Let visitors compare similar items side by side
medium | measure on the page | shop / list

Where items differ in many small details (technical goods, but also ranges with subtle differences in fabric, fit or features), wide-screen visitors can put a few items into a side-by-side comparison. Every list item shows a compare checkbox without needing a hover, and once one is ticked a panel stays in view listing the chosen items, how many more can be added, a way to remove each, and a clear button to open the comparison. Building such a feature for phones is rarely worth it, since narrow screens show only one column at a time.

Check: At 1280px width on a list of items that carry 4 or more specification facts each, look for a compare control. Fail if there is none; if it appears only on hover; or if, after ticking an item, no panel stays visible showing the selected items and a button to open the comparison.

Sources: https://baymard.com/blog/findability-vs-discoverability-ux https://baymard.com/blog/premium-apparel-brand-revenue-increase https://baymard.com/research-articles/ecommerce-quick-views https://baymard.com/research-articles/provide-comparison-features

### list.empty-filter-result-has-way-back: Never leave visitors on an empty filtered list
medium | measure on the page | any / list

Filtering never ends on a blank page. Either an option that would match nothing cannot be chosen, or the empty result says that nothing matches these filters and offers to remove one.

Check: Combine filter options until the list is empty, or choose an option with zero matches. Fail if such a choice is possible and the resulting page shows neither a message naming the active filters nor a control that removes one or clears all.

Sources: https://baymard.com/blog/ecommerce-filter-ui

### list.filter-by-what-items-show: Let visitors filter by every fact shown on list items
medium | read the content | any / list

Any fact that list items display (a type, a size, a feature) is also offered as a filter. Seeing a fact on the cards tells visitors it matters, so they look for a way to narrow by it and waste time hunting when it is not there.

Check: Check only list sections with more than 20 items (a cut-off chosen for small sites). Collect the attribute fields displayed on the list items, leaving out price, rating, colour, size and brand, which another check covers; fail for each remaining displayed attribute that has at least 2 different values across the items and no matching filter.

Sources: https://baymard.com/blog/ecommerce-filter-ui https://baymard.com/research-articles/have-filters-for-list-item-info https://baymard.com/research-articles/macys-filtering-experience

### list.filter-shows-match-counts: Show how many items each filter option leaves
medium | measure on the page | any / list

Every filter option states how many items match it, so visitors can tell before choosing whether the option leads anywhere and which options are worth trying.

Check: For every filter option look for a number of matching items beside its label. Fail when the options carry no such number.

Sources: https://baymard.com/blog/ecommerce-filter-ui https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/promoting-product-filters https://baymard.com/research-articles/vitamins-and-supplements-launch

### list.filters-for-long-lists: Give long lists filters for price, rating, colour, size, brand
medium | read the content | any / list

A list that is too long to read through lets visitors narrow it by what they choose on: price, average customer rating, colour, size and brand wherever each one applies, plus the attributes special to that kind of item. A site with a single brand does not need the brand filter.

Check: Check only list sections with more than 20 items (a cut-off chosen for small sites). Fail if the section has no filter controls at all, or if its items carry a price, rating, colour, size or brand field with at least 2 different values and no filter exists for that field.

Sources: https://baymard.com/blog/ecommerce-filter-ui https://baymard.com/blog/findability-vs-discoverability-ux https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/blog/ux-design-principles https://baymard.com/research-articles/5-essential-filters https://baymard.com/research-articles/current-state-product-list-and-filtering https://baymard.com/research-articles/macys-filtering-experience https://baymard.com/research-articles/vitamins-and-supplements-launch

### list.first-items-show-the-range: Let the first items show the full range
medium | read the content | any / list, home

The order a list has before anyone sorts it shows the breadth of what is offered: every major kind of item appears among the first 20 or so, and among the first 10 or so on phones. A simple recipe is best-sellers first, with each kind that makes up more than a tenth of the list guaranteed a place in that opening stretch. Price or alphabetical order as the starting order hides the range, and the starting order is named along the lines of “Featured” or “Relevance”, not “Popular”.

Check: Take each list in its default order, whatever its length, and group the items by type or category. Fail if a type that makes up more than a tenth of the items has no item among the first 20 (the first 10 for the phone layout).

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/default-sort-type

### list.first-picture-shows-what-is-sold: Make the first picture show exactly what is offered
medium | judge | any / list, home

The picture shown first on a list item makes clear what the thing is and what it is for, and is large enough to read. When the item is a set or a pack, that picture shows everything included, so visitors do not misjudge what they get for the price.

Check: Look at each list item's first picture at the size used in the list, without reading the title. Fail if a reviewer cannot tell what is offered, or if the item is a set or pack and the picture shows only one piece of it.

Sources: https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/research-articles/include-contents-quantities-list-item-sets-bundles https://baymard.com/research-articles/secondary-hover-information

### list.item-extra-actions-kept-apart: Keep extra buttons apart from a list item's main link
medium | measure on the page | any / list, home

When a list item also holds controls that do something else (add to cart, a colour choice, a link to reviews), the picture and title that open the detail page sit next to each other and the other controls are grouped after them. With a mouse, everything that leads to the same place highlights together, so visitors can tell that the controls left unhighlighted do something different.

Check: For list items whose links and buttons have more than one destination or action: fail if a control with a different action sits between the picture and the title, or among other elements that open the detail page.

Sources: https://baymard.com/research-articles/list-items-hover-and-hit-area

### list.item-info-easy-to-tell-apart: Make each fact on a list item look distinct
medium | measure on the page | any / list

On a list item every kind of information (name, price, each key fact) is set apart from its neighbours by size, weight, colour, spacing, line breaks or bullets, and the main part of the name stands out most. Name, type and features run together in one uniform string force visitors to read each card word by word.

Check: On each list item compare the computed font size, weight, colour and line position of the title, the price and every attribute. Fail if two or more different kinds of information share one text run in an identical style, or if the title is not styled more strongly than the details beside it.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/research-articles/list-item-design-ecommerce https://baymard.com/research-articles/product-listing-information

### list.item-several-pictures: Let visitors flip through three or more pictures per list item
medium | measure on the page | tour, shop, restaurant / list

For things chosen largely by how they look, visitors can flip through at least 3 pictures of an item without leaving the list, counting the picture shown first. Arrows or dots tell them that more pictures exist: on wide screens these may appear when the item is pointed at, on phones they are always visible and the picture can be swiped.

Check: Check only lists whose items have 3 or more images. At 1280px hover a list item's picture and at 390px view it as loaded: fail if fewer than 3 pictures can be reached from the list item, or if at 390px no dots or arrows are visible before any touch.

Sources: https://baymard.com/research-articles/current-state-product-list-and-filtering https://baymard.com/research-articles/furniture-and-home-decor-ux-research https://baymard.com/research-articles/secondary-hover-information

### list.item-shows-its-versions: Show on the list item which versions exist
medium | measure on the page | shop / list

A list item tells visitors that it comes in several colours, sizes or materials and how many: colours as small colour samples, the number in text. On phones every colour can be reached from the list item itself, for instance in a row that swipes sideways, because a small note that more colours exist is easily overlooked and says nothing about which colours are held back. A price range alone does not explain what varies, and versions everybody expects, such as shoe sizes, need no mention.

Check: For each item that has 2 or more colour or material options, fail if its list item gives no sign of them. At 390px width also count the colour samples that can be reached from the list item, visible or by swiping, and fail if that is fewer than the item's colours.

Sources: https://baymard.com/research-articles/combine-variations-one-list-item https://baymard.com/research-articles/mobile-interactive-color-swatches https://baymard.com/research-articles/product-finding-2024-launch https://baymard.com/research-articles/product-listing-information https://baymard.com/research-articles/product-page-suggestions-information

### list.item-title-says-what-it-is: Make each list title say what the item is
medium | judge | any / list, home

A list item's title tells what kind of thing it is, not only a brand or series name; when the name alone means nothing to a newcomer, the kind of item is added to it. On phones the title stays within 3 to 4 lines, because a longer one is read as a description instead of a title.

Check: Read each list item title with its picture covered and fail if it does not tell what kind of thing is offered. In addition, at 390px width count the rendered lines of each title and fail if any title takes more than 4.

Sources: https://baymard.com/research-articles/product-listing-information

### list.items-shown-at-once: Show enough items at once, then a “load more” button
medium | read the content | any / list

A list shows enough items in one go for visitors to grasp the range without wearing them out: 15 to 30 per batch on phones, 50 to 150 on wide screens (the upper half for things judged by their picture, the lower half for things judged by their specifications). Further items arrive through a “load more” button instead of endless scrolling, and pictures load as they come into view so the larger batch stays fast.

Check: Read each list section's batch size and item count. Fail if the list holds more items than one batch and the batch is under 15 for the phone layout or under 50 for the wide-screen layout.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/number-of-items-loaded-by-default https://baymard.com/research-articles/product-finding-2024-launch

### list.key-facts-on-items: Put one to three deciding facts on each list item
medium | read the content | any / list

Besides name, picture and price, each list item carries the 1 to 3 facts that decide whether this kind of thing fits the visitor: a key measurement or capacity, who or which occasion it suits, the conditions it copes with, or one decisive technical figure. Visitors can then rule items in or out without opening every detail page.

Check: For each list, count the attribute fields shown on an item besides title, price, image and rating. Fail if the items show 0 such fields while their detail pages hold structured attributes.

Sources: https://baymard.com/blog/conversion-audit https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/b2b-electronic-components-machinery-launch https://baymard.com/research-articles/contextual-list-item-information https://baymard.com/research-articles/ecommerce-quick-views https://baymard.com/research-articles/product-listing-information

### list.long-filter-option-lists-searchable: Add a search box and a logical order to long filters
medium | measure on the page | shop / list

A filter with many options (roughly more than 15 to 20) gets a small search box at its top that narrows the options as the visitor types, with a way to clear it. Options are always in an order that fits their kind: names alphabetically, numbers from smallest to largest by their real value (taking units into account), and the list is not squeezed into a tiny box that shows only a couple of options at a time.

Check: Open each filter group on list pages at 1280px width. Fail if a group has more than 20 options and no search input, if numeric options are not in ascending order of real value, if text options are in no recognisable order, or if a scrolling options box shows fewer than 5 options at once.

Sources: https://baymard.com/research-articles/allow-search-for-long-filter-options-lists

### list.map-beside-list-of-places: Show a map next to a list of places
medium | read the content | tour / list

When a list holds places to stay in different locations, a map showing where each one lies sits on the same page as the list and is visible from the start. A map behind a link or in a separate view is often never found, and moving back and forth between two views loses the visitor's place.

Check: For each list page whose items are lodgings with different addresses, look for a map section on that page. Fail if there is none, or if the map can be reached only through a link, a tab or a pop-up window.

Sources: https://baymard.com/research-articles/accommodations-split-view https://baymard.com/research-articles/new-research-travel-accommodations

### list.mark-unavailable-on-list-items: Mark sold-out items already in the list
medium | read the content | shop, tour, restaurant / list

An item that cannot currently be ordered or booked says so on its list item, in words, before anyone clicks it. Discovering it only on the detail page raises hopes and then dashes them, wastes time and leaves a poor impression.

Check: For every item marked out of stock, sold out or unavailable, check its list item. Fail if the list item shows no availability text and looks the same as orderable items.

Sources: https://baymard.com/research-articles/product-finding-2024-launch

### list.no-promo-above-or-inside-list: Keep promotions out of the top and middle of a list
medium | read the content | any / list

On a list page no promotional banner, video or advert sits between the page heading and the list, where its text is taken for the list's title and its links for filters, and none is slotted between the rows, where visitors take it to mean the list is over. A picture-based promotion may follow the list or sit in a side column; a block of plain text links right under the list is avoided because it looks like sub-categories.

Check: On each list page read the order of sections. Fail if a promotional section (banner, advert, video, campaign) comes before the list section, if blocks that are not items are inserted among the list items, or if a section made only of text links directly follows the list.

Sources: https://baymard.com/research-articles/avoid-these-ecommerce-graphics https://baymard.com/research-articles/dtc-avoid-intermediary-category-pages

### list.photo-and-duration-on-list-items: Show a photo and the duration on each list item
medium | measure on the page | tour / home, list

Each tour in a list carries a photo and says how long it lasts, so visitors can picture it and compare options without opening every detail page. A list of bare names, or a vague word such as “longer”, makes choosing slow and joyless.

Check: On each list of tours, inspect every item card: it must contain an image and a text that states a length of time (a number with a unit such as minutes, hours or days). Fail, and count the cards that miss either one.

Sources: https://baymard.com/research-articles/tours-and-experiences-launch https://baymard.com/research-articles/travel-site-ux-best-practices

### list.plain-filter-words: Name filters in customers' everyday words
medium | judge | any / list

Filter names and their options use the words customers themselves use, and the same word for the same thing everywhere. A trade term that has to stay gets a short explanation right where it appears: a tip on desktop, an easy-to-tap icon or link on phones, or a line under the option.

Check: Read every filter name and option as a first-time customer would. Fail for each term a newcomer is unlikely to understand that has no explanation beside it, and for options whose difference from each other is not explained.

Sources: https://baymard.com/blog/conversion-audit https://baymard.com/blog/ecommerce-filter-ui https://baymard.com/research-articles/ecommerce-compatibility-databases https://baymard.com/research-articles/explain-industry-specific-filters

### list.price-per-unit: Show the price per unit when amounts differ
medium | read the content | shop, restaurant, service / list, detail

When a list holds similar things sold in different amounts (pack sizes, volumes, weights, numbers of servings), each of them shows a price per unit next to its total price, using the same unit across things that are compared. The total remains the more prominent of the two; the unit price is smaller but easy to find.

Check: Within one list, find the items that carry a quantity, volume or weight and differ in it. Fail if those items show no per-unit price.

Sources: https://baymard.com/research-articles/10-sales-ux-best-practices https://baymard.com/research-articles/current-state-ecommerce-product-page-ux https://baymard.com/research-articles/current-state-product-list-and-filtering https://baymard.com/research-articles/grocery-site-ux-launch https://baymard.com/research-articles/price-per-unit

### list.range-slider-done-right: Make price sliders precise, or use typed fields
medium | measure on the page | any / list

A slider for a price or other number range has typed fields next to it for exact values, shows the current value of each handle while it is dragged, and uses a scale that gives most room to where most items actually sit rather than an even scale stretched by a few outliers. Two-handle sliders have handles that visibly point toward each other, and a click on the track explains that the handles must be dragged instead of silently moving one. If these cannot be done, plain fields or ticked ranges work better than a slider.

Check: For each range slider in a filter, check: two number fields that accept typed values; a live value label while dragging; and the share of track width covering the middle half of item prices (fail if under about a third). Fail if any of these is missing.

Sources: https://baymard.com/research-articles/slider-interfaces

### list.rating-sort-weights-count: Sort by rating using both the score and how many rated
medium | measure on the page | any / list

Sorting a list by customer rating weighs the number of ratings as well as the average, so an item with a slightly lower score from many people ranks above a perfect score from one or two. At the least, items need a minimum number of ratings before their average can put them at the top. A list led by barely rated items looks untrustworthy and makes visitors abandon the sort.

Check: Sort a list by rating and read the first 5 items' average and count. Fail if an item with fewer than 5 ratings ranks above an item with a lower but still high average (4 or more) backed by at least 5 times as many ratings.

Sources: https://baymard.com/research-articles/sort-by-customer-ratings

### list.rating-with-count: Show the number of ratings next to the average
medium | measure on the page | any / home, list, detail

Wherever a list item shows an average rating, the number of ratings behind that average stands right beside it. Visitors do not trust a lone average, cannot rank items with similar scores without it, and prefer a slightly lower score from many people over a perfect score from a handful.

Check: For each list item that renders stars or a rating value, look for the number of ratings rendered within the same item. Fail if any item shows an average without that number. Items with no rating at all are not checked.

Sources: https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/user-centered-design https://baymard.com/research-articles/desktop-ux-ecommerce https://baymard.com/research-articles/product-listing-information https://baymard.com/research-articles/product-page-suggestions-information https://baymard.com/research-articles/sort-by-customer-ratings https://baymard.com/research-articles/user-perception-of-product-ratings https://baymard.com/research-articles/user-ratings-distribution-summary

### list.set-contents-in-item-text: Name what a set contains, and how many, on the list item
medium | read the content | shop, tour, service, restaurant / list

A list item for a set, bundle or multi-pack states in words which pieces it includes and how many of each, in the title, a subtitle or a consistently formatted line, so visitors need not count objects in a cropped picture or open the page. Sets with many kinds of pieces list them as a separate line in the same format on every item, leaving the title free for what differs.

Check: Find items whose title or type marks them as a set, bundle, pack, kit or package (or that have an included-items field). Fail if the list item text does not name the included pieces with their quantities.

Sources: https://baymard.com/research-articles/include-contents-quantities-list-item-sets-bundles

### list.show-applied-filters: Show the active filters above the list, each removable
medium | measure on the page | any / list

As soon as a filter is on, the chosen options are named in one place next to the list (above it, or on top of the filter panel), each with its own remove control and one control that clears them all. A bare number of active filters does not count, and an option that is unclear by itself is shown together with the name of its filter.

Check: Apply two filters, once at 1280px and once at 390px width, with the filter panel closed where it can close. Fail if no element next to the list names the chosen options, if they cannot be removed one by one from there, or if only a count of active filters is shown.

Sources: https://baymard.com/blog/ecommerce-filter-ui https://baymard.com/blog/product-listing-page-plp-ux https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/current-state-product-list-and-filtering https://baymard.com/research-articles/how-to-design-applied-filters https://baymard.com/research-articles/macys-filtering-experience https://baymard.com/research-articles/vitamins-and-supplements-launch

### list.show-filtered-value-on-items: Show the value visitors filtered or sorted by on each item
medium | measure on the page | any / list

When a visitor sorts a list by a fact, or filters it by a range or by a fact that can hold several values, each list item shows its own value for that fact, even if the item normally does not. Otherwise visitors know only that items fall somewhere in the chosen range, or in some order, and must open each one to check. A yes-or-no filter needs no such addition, since every remaining item has the same answer.

Check: On a list page, apply a sort by a fact other than price or rating, or a range filter (duration, size, capacity), then read the list items. Fail if the items do not display their individual value for the sorted or filtered fact.

Sources: https://baymard.com/research-articles/contextual-list-item-information

### list.size-filter-first-and-open: Put the size filter at the top and keep it open
medium | measure on the page | shop / list

On a list of wearable items with a filter column, the size filter sits at or near the top and is expanded from the start, with its sizes laid out as a grid of buttons, so it is in view the moment the list opens. Most visitors skip a size filter they do not see, then fall for items that turn out to be unavailable in their size and have to start over. A category filter or one or two collapsed filters may sit above it as long as the size options stay visible.

Check: At 1280px on a list page of clothing or footwear that has a size filter in a side column, check that the size filter is expanded on load and that its first row of options is inside the first viewport. Fail if it is collapsed, or if other expanded filters push it below the fold.

Sources: https://baymard.com/research-articles/apparel-put-size-filter-near-top-and-expand-for-sidebar-filtering

### list.size-filter-grouped: Group size filter options by size type, with headings
medium | read the content | shop / list

When items come in several sizing systems (letter sizes, numeric sizes, waist and length, petite or tall ranges), the size filter shows each system as its own group under a heading that names it, instead of one mixed run of values. Visitors who cannot tell what the numbers stand for skip size filtering, pick the wrong size, or leave, and even those who find their size lose confidence when other values make no sense to them. Where only letter or only numeric sizes are listed, showing the matching value of the other system next to each option helps people who think in the other one.

Check: Read the options of a size filter. Fail if they mix more than one kind of value (letters and numbers, or numbers of different meaning such as waist and length) in one ungrouped list, or if any group of numeric values has no heading saying what it measures.

Sources: https://baymard.com/research-articles/apparel-ecommerce-ux-research-launch https://baymard.com/research-articles/apparel-how-to-format-size-options-in-the-size-filter

### list.sort-options: Offer sorting by price, rating, best-selling and newest
medium | read the content | any / list

A list that visitors need to reorder offers the orders they look for: price in both directions, best rated first, best-selling, and newest, plus an order special to the kind of item where one helps (a weight, a length, a date). Alphabetical order is left out, because visitors cannot guess how things are named.

Check: Check only list sections with more than 20 items (a cut-off chosen for small sites). Fail if there is no sort control; if price sorting is missing or runs in one direction only; or if the items carry ratings, sales figures or dates and the matching order (best rated, best-selling, newest) is missing.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/b2b-electronic-components-machinery-launch https://baymard.com/research-articles/category-specific-sorting https://baymard.com/research-articles/current-state-product-list-and-filtering https://baymard.com/research-articles/essential-sort-types https://baymard.com/research-articles/just-copy-amazon-fallacy https://baymard.com/research-articles/telco-ux-research https://baymard.com/research-articles/use-product-tables-for-desktop-product-listings

### list.whole-item-one-click-area: Make the whole list item one clickable area
medium | measure on the page | any / list, home

When everything on a list item leads to its detail page, the entire item is one clickable area, so a click on the description or on a detail is not wasted. With a mouse, pointing at any part highlights the item as a whole: title and picture react together, or the card gains a border, shadow or background change.

Check: For list items whose links all share one destination, click the picture, the title, the price and the description text in turn; fail if any of them does not open the detail page. At 1280px hover the picture and fail if neither the title nor the card as a whole changes, then test the reverse.

Sources: https://baymard.com/research-articles/list-items-hover-and-hit-area

### list.compare-table-show-differences: Let the comparison table hide rows that are identical
low | measure on the page | shop / list

A comparison table offers a way to show only the facts in which the chosen items differ, so visitors are not left scanning long runs of identical values; shading the differing rows is a weaker fallback. Its facts are grouped under headings instead of one alphabetical run, the item names, pictures and prices stay pinned at the top while scrolling, and rows are separated by lines or alternating shading.

Check: Open the comparison view with at least 2 items at 1280px width. Fail if there is no option to hide identical rows and differing rows are not highlighted either; also fail if facts are not grouped under headings, if the item header row scrolls out of view, or if rows have neither lines nor alternating shading.

Sources: https://baymard.com/research-articles/user-friendly-comparison-tools

### list.mark-items-in-cart: Mark list items that are already in the cart
low | measure on the page | shop, tour / list

In lists and search results, an item the visitor has already put in the cart looks different (a label, border or background) and may offer a link to the cart or its add-ons; visited items may also be marked. Similar-looking items are otherwise hard to find again. Where adding to the cart reserves stock, the item says it is in the visitor's cart instead of showing it as nearly or fully sold out.

Check: Add an item to the cart, then reopen the list that contains it. Fail if its list item looks identical to the others; on sites that reserve stock, also fail if it now shows a low-stock or sold-out label without saying it is in the visitor's cart.

Sources: https://baymard.com/research-articles/highlight-products-if-in-users-cart

### list.promote-key-filter-above-list: Put the one deciding filter as shortcuts above the list
low | judge | any / list

When nearly every visitor to a list should first pick one kind of choice (for example the type of tour or the style of item), a few of its options appear as plain shortcut buttons right above the list, and they also stay in their normal place among the filters. This is reserved for truly deciding choices, since visitors read the shortcuts as advice and a weak one leads them into a list that is too narrow; banner-like graphics are avoided because they get ignored.

Check: Look at the list page and its filters. Fail if a filter splits the list into clearly different kinds that almost every visitor must choose between and it is offered only inside the filter panel; also fail if shortcuts above the list are styled as banners, are missing from the filter panel, or promote a minor attribute.

Sources: https://baymard.com/research-articles/macys-filtering-experience

### list.row-layout-for-fact-heavy-items: Use wide rows for items compared on many facts
low | measure on the page | shop, service / list

When the items in a list are chosen mainly on specifications rather than looks, they are laid out as full-width rows (or, on wide screens, a table with one column per fact) instead of a grid of narrow cards, so several facts fit side by side and can be compared down the list. Narrow cards either grow very tall or drop facts, sending visitors back and forth between list and detail pages. On phones a simple row list works better than a wide table.

Check: At 1280px, on a list whose items each show 5 or more facts besides name, price and picture, count the items per row. Fail if 3 or more items share a row and the cards are taller than 75% of the viewport height, or if facts present on the detail page are missing from the cards to keep them short.

Sources: https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/b2b-electronic-components-machinery-launch https://baymard.com/research-articles/ecommerce-quick-views https://baymard.com/research-articles/use-product-tables-for-desktop-product-listings

### list.sale-filter: Let shoppers filter for discounted items
low | read the content | shop / list

When some items in a list are on sale, the filters include a sale or deals option in plain view among the main filters, not tucked inside the price filter, so bargain hunters can set everything else aside at once.

Check: If any item in a list has a reduced price and the list offers filters, fail when no filter option selects discounted items, or when that option exists only inside the price filter.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices

### list.show-total-count: Show how many items the list holds
low | measure on the page | any / list

A list states its total number of items near its top, and again at the bottom when it is long. The number tells visitors how much there is to look through and whether narrowing down is worthwhile, while staying modest enough not to distract.

Check: On each list page at 1280px and at 390px width, look for a visible count of the listed items within the first screen of the list. Fail if there is none.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/research-articles/2021-telco-benchmark

### list.thematic-filters: Let visitors filter by use, occasion or style
low | read the content | shop, tour / list

Besides plain attributes, a list offers filters for the purpose or theme people shop by, such as an activity, a season, an occasion or a style. Without them, visitors with a need in mind cannot narrow a long list to it and conclude the site does not carry what they want; such filters help most those who lack expert knowledge and want guidance.

Check: For a list section with filters and more than 20 items, check whether at least one filter group describes purpose or theme (activity, occasion, season, style, difficulty, suitable for) rather than a physical attribute or price. Fail if none does.

Sources: https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/macys-filtering-experience

### list.total-count-follows-filters: Update the item count when a filter changes the list
low | measure on the page | any / list

The item total shown with a list always describes the whole current selection, across every batch or page: when a filter or search narrows or widens the list, the number changes with it. Visitors judge from that number whether the list is now too broad or too narrow, so a figure left over from before the filter misleads them.

Check: On a list page with filters and a visible item count, at 1280px and at 390px width, apply a filter that removes at least one item. Load every batch or page and count the items the filter leaves; compare that with the shown count. Never use the shown label itself, or only the items loaded so far, as the reference; if every item can't be loaded, mark the check not tested. Fail if the two differ.

Sources: https://baymard.com/research-articles/2021-telco-benchmark
