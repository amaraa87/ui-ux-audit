# Search: 15 rules

Read the contents list, then only the entries that fit the task: search this file for `### <id>`.

## Contents

- search.finds-items-and-categories-by-name (high): Make search find every item and category by its name
- search.no-results-offers-next-steps (high): Give visitors a way forward when a search finds nothing
- search.field-easy-to-find (medium): If the site has search, show it on every page
- search.finds-non-item-pages (medium): Let search find policy, delivery and help pages too
- search.keep-query-after-search (medium): Keep the searched words in the field after searching
- search.result-pictures-match-searched-colour (medium): Show the searched colour in each result's picture
- search.sort-results-within-a-category (medium): Offer a category when visitors sort search results
- search.submit-button-next-to-field (medium): Put a visible search button right next to the field
- search.suggestion-list-short-and-visible (medium): Keep search suggestions to a short, fully visible list
- search.suggestions-keyboard-and-active-row (medium): Let visitors step through search suggestions with the keyboard
- search.tolerates-typos-and-short-forms (medium): Make search forgive small typos and short forms
- search.understands-feature-and-use-words (medium): Make search understand features and intended uses
- search.no-search-box-on-small-site (low): Leave out the search box on a very small site
- search.suggest-categories-while-typing (low): Suggest a category to search within
- search.suggestions-distinct-and-relevant (low): Remove duplicate and off-topic search suggestions

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. A check describes the whole test: on a live site run the read-only part and report the rest as not tested.

### search.finds-items-and-categories-by-name: Make search find every item and category by its name
high | measure on the page | any / list

Typing or pasting an item's exact name or model number brings that item up at the top; when it does not, people conclude the site does not offer it. A query that equals a category name leads to that category page, or shows the same items with the same filters as the category does. When the match is less certain, the results page links to the likely categories instead of redirecting.

Check: Only when the site has a search field. For each item, submit its exact title and fail if the item is not the first result. For each category label, submit it and compare with the category page: fail if the search neither lands on the category page nor returns the same set of items (unrelated extras and missing items both count).

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/user-centered-design https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/apparel-put-size-filter-near-top-and-expand-for-sidebar-filtering https://baymard.com/research-articles/apparel-search https://baymard.com/research-articles/autodirect-searches-matching-category-scopes https://baymard.com/research-articles/ecommerce-search-query-types https://baymard.com/research-articles/mobile-ecommerce-search-and-navigation https://baymard.com/research-articles/search-scope

### search.no-results-offers-next-steps: Give visitors a way forward when a search finds nothing
high | measure on the page | any / list

A search that finds nothing must not end in a dead end. Besides saying that nothing matched, the page offers real paths onward: links to related or popular categories and items, a simpler or corrected search that does return results, and the business's phone number or chat. Advice such as checking the spelling is not enough by itself, because people rarely act on it.

Check: Only when the site has a search field. Submit a nonsense query that matches nothing and inspect the main content of the resulting page, ignoring header and footer. Fail if it holds no link to a category or item, no suggested alternative search, and no phone number, chat or contact link; text tips alone count as a fail.

Sources: https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/research-articles/10-sales-ux-best-practices https://baymard.com/research-articles/mobile-ecommerce-search-and-navigation https://baymard.com/research-articles/no-results-page

### search.field-easy-to-find: If the site has search, show it on every page
medium | measure on the page | any / any

When a site offers search, the search field is easy to spot on every page, on phones too, so a visitor who gets stuck browsing can switch to searching at once. A hidden or missing phone search is a common serious finding.

Check: Only when the site has a search feature. At 1280px and at 390px, on every page type, fail if neither a search field nor a clearly labelled search control is visible in the header without opening a menu.

Sources: https://baymard.com/blog/conversion-audit https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/user-centered-design https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/blog/ux-design-examples https://baymard.com/blog/ux-statistics

### search.finds-non-item-pages: Let search find policy, delivery and help pages too
medium | measure on the page | any / any

Visitors expect the search box to cover the whole site, not only the catalogue. Any information page reachable through the menu or footer (returns, delivery, help, contact) is also findable through search: either as a clearly marked result among the items, or by sending the visitor straight to that page when the query plainly names it.

Check: Only when the site has a search field. For each non-item page linked from the nav or footer, submit its link label as a query. Fail for every label where the results neither list that page nor lead directly to it.

Sources: https://baymard.com/blog/search-bar-ui https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/ecommerce-search-query-types https://baymard.com/research-articles/support-non-product-search

### search.keep-query-after-search: Keep the searched words in the field after searching
medium | measure on the page | any / list

After a search, the words the visitor typed stay in the search field, and the results page also names them, for example in its heading. People commonly adjust a search by adding or removing a word; an emptied field forces them to retype everything, which hurts most on phones.

Check: Only when the site has a search field. Submit a query built from an item title on the site, then read the search input's value and the visible text of the results page. Fail if the input is empty or differs from the query, or if the query appears nowhere else on the results page.

Sources: https://baymard.com/blog/search-bar-ui https://baymard.com/blog/user-centered-design https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/mobile-app-ux-trends https://baymard.com/research-articles/persist-search-queries

### search.result-pictures-match-searched-colour: Show the searched colour in each result's picture
medium | measure on the page | shop / list

When someone searches for, or filters by, a colour, material or pattern, every list item whose versions include it switches its picture to that version. Showing the default picture makes results look irrelevant and stops people comparing the version they want; where versions are listed as separate items, non-matching ones are left out instead.

Check: Search for a colour word together with an item type that the site sells in several colours, or apply a colour filter. Fail if any result that offers the colour still shows a picture of a different colour.

Sources: https://baymard.com/research-articles/color-and-variation-searches

### search.sort-results-within-a-category: Offer a category when visitors sort search results
medium | measure on the page | shop / list

Sorting a site-wide search by price or rating pushes loosely matching items (accessories, add-ons, unrelated things that share a word) to the top. So when search results span several categories, the sort control also offers the likely category together with the order, for example that category by lowest price, and applies both at once; plain site-wide sorting may stay available below. Merely disabling sorting with a note to pick a category first is not understood.

Check: Search for a common item type whose results include items from more than one category, then sort by lowest price. Fail if the first 5 results are mostly from a different category than the item type searched for and the sort control offered no category-limited choice.

Sources: https://baymard.com/research-articles/faceted-sorting https://baymard.com/research-articles/search-scope

### search.submit-button-next-to-field: Put a visible search button right next to the field
medium | measure on the page | any / any

A search field has its own visible submit button directly beside it, on phones too. Many people reach for a button next to the field rather than the key on the on-screen keyboard; without one they pause, scan the screen, or nearly tap the clear icon by mistake. When the field is opened by a magnifying-glass icon, that icon must not be the only thing that looks like a submit button.

Check: Only when the site has a search field. At 390px width open the search field, type a word, and look for a visible button (icon or text) inside or immediately beside the field that submits the search when tapped. Fail if the only ways to submit are the keyboard key or a suggestion, or if the nearest magnifying-glass icon merely shows and hides the field.

Sources: https://baymard.com/blog/search-bar-ui https://baymard.com/research-articles/mobile-app-ux-trends https://baymard.com/research-articles/mobile-search-submit-button https://baymard.com/research-articles/mobile-ux-ecommerce

### search.suggestion-list-short-and-visible: Keep search suggestions to a short, fully visible list
medium | measure on the page | any / any

When the search field suggests queries while the visitor types, the list stays short: no more than 10 suggestions on a wide screen and 4 to 8 on a phone. The list grows to its natural height without a scrollbar of its own and carries no extra content that competes with the suggestions. On phones it is not covered by sticky bars or chat buttons, and each row is large and spaced enough to tap without hitting its neighbour.

Check: Only when the search field shows suggestions while typing. Type two letters shared by many item titles. At 1280px fail if more than 10 suggestions show or the list container scrolls internally. At 390px fail if more than 8 show, if any fixed-position element overlaps the list, or if rows touch each other or use text smaller than the page's body text.

Sources: https://baymard.com/research-articles/autocomplete-design

### search.suggestions-keyboard-and-active-row: Let visitors step through search suggestions with the keyboard
medium | measure on the page | any / any

In a suggestion list, the row under the mouse or under keyboard focus is shaded and the pointer turns into a hand. The up and down arrow keys move through the rows, Enter submits the active one, and the active suggestion is copied into the search field so it can be edited before submitting. Moving past the last row returns to the field with the visitor's own text.

Check: Only when the search field shows suggestions while typing. At 1280px type two letters and press the down arrow: fail if the first row's background does not change, if the input's value does not become that row's text, or if Enter does not load results for it. Keep pressing down past the last row and fail if the input does not return to the typed letters. Hover a row and fail if its background stays the same or the cursor is not a pointer.

Sources: https://baymard.com/research-articles/autocomplete-design https://baymard.com/research-articles/copy-search-suggestion-to-search-field

### search.tolerates-typos-and-short-forms: Make search forgive small typos and short forms
medium | measure on the page | any / list

A query with a small slip (one letter missing, two letters swapped, a name spelled the way it sounds) still brings up the intended items, and suggestions shown while typing do not vanish or turn unrelated at the first typo. Abbreviations, symbols and their written-out forms return the same results.

Check: Only when the site has a search field. Take an item title of 6 or more letters, remove one letter, and submit it; fail if the item is missing from the results. If suggestions appear while typing, type the same misspelling and fail if the list is empty or unrelated. Where item texts contain a unit or an abbreviation, submit both the short and the written-out form and fail if the result sets differ.

Sources: https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/findability-vs-discoverability-ux https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/ecommerce-search-query-types https://baymard.com/research-articles/mass-merchant-best-practices https://baymard.com/research-articles/mobile-ecommerce-search-and-navigation https://baymard.com/research-articles/offer-autocomplete-suggestions-for-misspellings

### search.understands-feature-and-use-words: Make search understand features and intended uses
medium | measure on the page | shop, tour, service / any

Search handles the ways people actually phrase what they want, not only item names: a kind of item plus a feature (size, capacity, colour), what it is for or the occasion, the problem it solves, or what it must work with. Such a query returns the matching items, ideally as the right category with matching filters already switched on, instead of an empty page while matching items exist.

Check: For 3 items on the site, search for their type combined with one listed attribute (for example a size, a colour or a use such as winter) without using the item's name. Fail if any query returns no results or does not include the item, although the item carries that attribute.

Sources: https://baymard.com/research-articles/10-sales-ux-best-practices https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/color-and-variation-searches https://baymard.com/research-articles/mobile-ecommerce-search-and-navigation

### search.no-search-box-on-small-site: Leave out the search box on a very small site
low | read the content | any / any

A site with only a handful of items does not need a search box by default: its visitors browse the menu and the list first and look for search only after browsing has let them down. Clear categories, complete item information and a thorough FAQ pay off more, and a weak search leaves a worse impression than none. Search starts to earn its place at around 20 items, or earlier when the site holds a lot of help or article content or its visitors hunt for unusual item features. How much the field stands out (position, contrast, size) tells visitors whether to search or to browse, so where a small browse-first site keeps search, a modest field or an icon in the header is enough.

Check: Count the items in all list sections and the non-item content pages. Flag as advice, not as an error, when a search field exists in the nav or in any section, the site has fewer than 20 items, and its other pages are only the usual few (about, contact, FAQ, policies). A generator should not add a search field under the same condition; if the owner asks for one, it uses the small header variant, not a wide central field.

Sources: https://baymard.com/blog/search-bar-ui https://baymard.com/blog/user-centered-design https://baymard.com/research-articles/apparel-search https://baymard.com/research-articles/dtc-search https://baymard.com/research-articles/new-research-direct-to-consumer https://baymard.com/research-articles/search-field-design

### search.suggest-categories-while-typing: Suggest a category to search within
low | measure on the page | shop / any

While the visitor types, the suggestion list also offers the word within its most relevant categories, styled differently from plain suggestions so the category is not read as part of the words. On the results page, categories that match the query well are promoted near the top so visitors can narrow to them and get fitting filters. A manual category picker next to the field, if any, never starts on a specific category.

Check: Type the start of a word that matches items in 2 or more categories. Fail if no suggestion names a category, or if category suggestions look identical to plain query suggestions. If a category picker sits beside the search field, fail when its default is anything but all categories.

Sources: https://baymard.com/research-articles/mobile-ecommerce-search-and-navigation https://baymard.com/research-articles/search-scope

### search.suggestions-distinct-and-relevant: Remove duplicate and off-topic search suggestions
low | measure on the page | any / any

The suggestions shown while someone types are all different from each other and related to what was typed: singular and plural forms or synonyms of the same thing are merged into one entry, and nothing unrelated is placed at the top. Near-duplicates make people stop to work out the difference, and off-topic entries make the search look unreliable.

Check: Type 3 to 5 common item words from the site into the search field, one at a time, and read the suggestion list. Fail if two suggestions differ only by plural form, word order or an obvious synonym, or if the first suggestion does not contain or relate to the typed word.

Sources: https://baymard.com/research-articles/mobile-app-ux-trends
