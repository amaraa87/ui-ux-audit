# Detail pages and media: 51 rules

Read the contents list, then only the entries that fit the task: search this file for `### <id>`.

## Contents

- detail.cancellation-terms-on-detail-page (high): State the cancellation terms on the detail page
- detail.duration-start-time-and-requirements (high): State duration, start time and who can take part
- detail.meeting-point-map (high): Show the meeting point on a map
- detail.no-horizontal-tabs (high): Do not hide main sections behind side-by-side tabs
- detail.option-buttons (high): Show sizes as buttons, not in a drop-down
- detail.out-of-stock-still-orderable (high): Let visitors order items that are briefly out of stock
- detail.price-stands-out (high): Make the price impossible to miss
- detail.room-details-and-photos (high): Describe each room fully and show photos of it
- detail.show-total-cost-early (high): Show delivery cost and extra fees before the cart
- detail.size-guide-with-measurements (high): Link a size guide with real measurements by the size choice
- media.enough-images-per-item (high): Show at least three pictures of each item
- media.gallery-thumbnails (high): Show a small preview of every gallery picture
- media.real-photos-not-ai-generated (high): Show real photos of the item, not generated pictures
- media.sharp-images (high): Use sharp pictures that stay sharp when enlarged
- media.show-the-real-service (high): Show real pictures of the service, not just graphics
- detail.allergen-and-diet-facts (medium): State allergens and diet suitability on every food item
- detail.alternatives-and-add-ons (medium): Suggest similar items and add-ons in separate groups
- detail.colour-options-described-in-words (medium): Describe each colour or shade option in plain words
- detail.consistent-spec-labels-and-units (medium): Use the same fact names, order and units on similar items
- detail.delivery-and-pickup-options-on-detail (medium): List delivery and pickup options on the detail page
- detail.delivery-date-near-buy (medium): Show the expected arrival date beside the buy button
- detail.discount-next-to-price (medium): Show a discount once, right beside the price
- detail.faq-on-detail-page (medium): Answer common questions on the detail page
- detail.free-delivery-near-buy (medium): Repeat free delivery next to the buy button
- detail.instalment-options-near-price (medium): Show pay-in-parts options next to the price of costly items
- detail.itinerary (medium): Give a step-by-step itinerary for each tour
- detail.link-compatible-items (medium): Link the items that work with this one
- detail.materials-making-and-green-claims (medium): Explain materials, how it is made and green claims
- detail.option-states-clear (medium): Make selected and unavailable options obvious
- detail.options-marked-and-priced (medium): Mark dish options as required or optional, with prices
- detail.options-show-combined-availability (medium): Once one option is picked, mark which others are unavailable
- detail.scannable-spec-table (medium): Make tables of facts easy to scan
- detail.suggestion-cards-complete (medium): Give suggested items a picture, full name, price and rating
- detail.title-names-key-feature (medium): Put a key feature into each item's title
- detail.unavailable-item-shows-alternatives (medium): On a discontinued item, lead with alternatives
- detail.what-is-included-and-group-size (medium): Say what the price includes and the group size
- media.dimensions-image (medium): Mark the measurements on a picture of the item
- media.enlarge-images (medium): Let visitors enlarge every item picture
- media.explain-feature-images (medium): Add a few words to pictures that show a feature
- media.in-scale-image (medium): Include one picture that shows the item's real size
- media.label-extras-not-included (medium): Say clearly when pictured extras are sold separately
- media.label-image-in-gallery (medium): Add a readable picture of the ingredients label
- media.photo-links-to-shown-items (medium): Let visitors reach the items shown in a large photo
- media.show-what-is-included (medium): Show everything the price includes in one picture
- media.signpost-hidden-thumbnails (medium): Make it obvious when more gallery previews are hidden
- media.varied-image-types (medium): Show more than plain white-background shots
- media.video-with-gallery (medium): Put videos in the picture gallery with a play icon
- media.worn-items-on-a-person (medium): Show wearable items on a real person
- detail.description-in-highlights (low): Present the main features as picture-and-text highlights
- detail.see-or-sample-in-person (low): Say where the item can be seen or sampled
- media.customer-social-photos (low): Show customers' social media photos of the item

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. A check describes the whole test: on a live site run the read-only part and report the rest as not tested.

### detail.cancellation-terms-on-detail-page: State the cancellation terms on the detail page
high | judge | tour / detail

The detail page tells visitors what happens if they cancel: until when they may do so and how much they get back. A tour is a large purchase and the terms differ a lot from one tour to the next, so visitors look for this before they book.

Check: On the detail page and around its booking button, look for text that states the cancellation deadline and the refund, or for a link placed there that opens such text. Fail if neither exists, or if the terms can be reached only from the footer or from inside the booking form.

Sources: https://baymard.com/research-articles/tours-and-experiences-launch https://baymard.com/research-articles/travel-site-ux-best-practices

### detail.duration-start-time-and-requirements: State duration, start time and who can take part
high | judge | tour / detail

A tour's detail page states how long the tour lasts, when it starts, and any requirement or limit on who can join, such as a minimum age, a weight limit or the fitness needed. When one of these is missing or hard to find, many visitors stop there and phone the company or look elsewhere.

Check: Read the detail page as a first-time visitor. Fail if you cannot find, without leaving the page, all three: the duration; the start time or times; and either the conditions for taking part (age, weight, fitness, health) or a plain statement that anyone can join.

Sources: https://baymard.com/research-articles/tours-and-experiences-launch https://baymard.com/research-articles/travel-site-ux-best-practices

### detail.meeting-point-map: Show the meeting point on a map
high | read the content | tour / detail

Every tour detail page has a map that marks where the tour departs or where guests meet, and also where it ends or picks guests up when those places differ. Most visitors do not know the area, so a written place name alone tells them little, and any ordinary embedded map is enough.

Check: For each detail page of a tour or experience, look for a map section and fail if there is none. Fail too if the item's data holds an end point or a pickup place that differs from the start while the map section has only one marker. A site that offers only a single tour passes when the map is on the home page or an about page instead.

Sources: https://baymard.com/research-articles/tours-and-experiences-launch https://baymard.com/research-articles/tours-and-experiences-provide-a-route-map https://baymard.com/research-articles/travel-site-ux-best-practices

### detail.no-horizontal-tabs: Do not hide main sections behind side-by-side tabs
high | read the content | any / detail

The main sections of a detail page (description, reviews, specifications, delivery and returns, questions, or amenities on a stay) are stacked down the page so that scrolling reaches all of them. They are not put in a row of tabs where only the first is open: visitors scroll past the row and conclude the content does not exist. On wide screens show the sections open; on phones show them open on short pages and as collapsed sections one under another on long ones. Tabs are acceptable only inside one section for its sub-parts, and on phones only when all of them (about 2 or 3) fit without sideways scrolling.

Check: On each detail page look for a tabs component whose panels hold main sections such as description, reviews, specifications, delivery or questions. Fail if one exists.

Sources: https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/avoid-horizontal-tabs https://baymard.com/research-articles/avoid-using-subpages https://baymard.com/research-articles/embedding-product-page-videos

### detail.option-buttons: Show sizes as buttons, not in a drop-down
high | read the content | shop, restaurant / detail

Size options, and other options such as colour, are laid out as visible buttons so visitors see at a glance what exists and what is in stock, instead of opening a drop-down that is easy to overlook and whose default value lets people order a size they never looked at. A long range is grouped by type or, on phones, placed in a row that swipes sideways with the last button visibly cut off.

Check: For each item, look at the fields that choose a size or a similar option. Fail if such a field is of a drop-down type (a select that hides its options until opened) instead of a set of visible buttons.

Sources: https://baymard.com/blog/conversion-audit https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/apparel-5-best-practices https://baymard.com/research-articles/current-state-ecommerce-product-page-ux https://baymard.com/research-articles/health-and-beauty-ux-research https://baymard.com/research-articles/use-buttons-for-size-selection

### detail.out-of-stock-still-orderable: Let visitors order items that are briefly out of stock
high | read the content | shop / detail

When an item or one of its variants is only temporarily out of stock, visitors can still order it; the page simply shows the longer delivery time, with a short note near the buy button explaining the wait, and points to similar items for those in a hurry. A plain out-of-stock message is a dead end, and an email-me-later button or a save-to-list feature on its own does not keep the sale.

Check: For each item or variant marked temporarily out of stock, check whether its order button is still active and a delivery estimate is shown. Fail if the button is removed or disabled and the only options left are a notification sign-up or a wishlist.

Sources: https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/handling-out-of-stock-products

### detail.price-stands-out: Make the price impossible to miss
high | measure on the page | any / detail

The price is visible as soon as the detail page opens, in the buy area beside the main button, and it stands out from the text around it: close to heading size, or set apart by bold type, colour or a contrasting background. A price that blends in works like a missing price and makes visitors suspect the site is hiding it.

Check: At 1280px and at 390px width, locate the price on each detail page. Fail if it is not in the same block as the main action button, or if its text is no larger than body text and is neither bold nor in a distinct colour.

Sources: https://baymard.com/research-articles/product-page-price-discounts

### detail.room-details-and-photos: Describe each room fully and show photos of it
high | judge | tour / detail, home

A small lodging site describes every room in the detail a shopper expects of a product: photos of that room, its beds, whether it has its own bathroom with a shower or a bath, and what comes with it. The photo gallery, the amenities and what makes the place and its surroundings special can be reached from the main menu.

Check: For each room or unit, check that it has photos of its own and that the text names the beds and the bathroom arrangement. Then read the menu. Fail if any room lacks photos or those facts, or if rooms, photos and amenities cannot be reached from a first-level menu item.

Sources: https://baymard.com/research-articles/new-research-travel-accommodations https://baymard.com/research-articles/travel-accommodations-booking-search

### detail.show-total-cost-early: Show delivery cost and extra fees before the cart
high | read the content | any / detail

The detail page tells visitors what they will pay in total: near the price it gives the cheapest delivery cost (or a range and what it depends on), any unavoidable surcharge or tax, and the order value at which delivery becomes free. Visitors want this before they add anything to the cart, most of all when delivery is large compared with the price or the item is bulky.

Check: If the site charges for delivery or adds fees or taxes at checkout, check each detail page for a delivery cost figure, a range or a calculator in or directly beside the buy section. Fail if the first place a visitor can learn these costs is the cart or the checkout.

Sources: https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/current-state-ecommerce-product-page-ux https://baymard.com/research-articles/furniture-and-home-decor-ux-research https://baymard.com/research-articles/show-shipping-costs-on-product-pages

### detail.size-guide-with-measurements: Link a size guide with real measurements by the size choice
high | judge | shop / detail

Wherever an item comes in sizes, a clearly visible link right next to the size choice opens a size guide made for that type of item (not one generic chart for everything). It gives measurements for every size the item is actually offered in, in both centimetres and inches, alongside conventional letter sizes, numeric sizes and international conversions, plus instructions for measuring oneself, ideally with a picture of where to measure. The guide offers a way to contact the business, the browser's Back button closes it onto the same item, and the height, measurements and size worn by any pictured model are stated near the photos. A chart that only converts between national sizes leaves visitors guessing and leads to returns or abandoned items.

Check: On a detail page with a size option, check for a size-guide link within the size-choice area. Open it and fail if it is missing, if it covers other item types instead of this one, if it gives no measurements for the sizes offered on that page, if measurements appear in only one unit, or if it offers no measuring instructions.

Sources: https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates https://baymard.com/research-articles/apparel-5-best-practices https://baymard.com/research-articles/apparel-ecommerce-ux-research-launch https://baymard.com/research-articles/apparel-size-information

### media.enough-images-per-item: Show at least three pictures of each item
high | read the content | any / detail

Every item's detail page has at least 3 pictures, ideally 3 to 5 or more, showing it from different angles and in use, because visitors decide from the pictures whether it suits them. When there are many items, the most important and popular ones get the fullest set first.

Check: Count the images of each item that has a detail page. Fail if any has fewer than 3.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices

### media.gallery-thumbnails: Show a small preview of every gallery picture
high | measure on the page | any / detail

On wide screens a detail-page gallery shows a small preview of each extra picture so visitors see what exists and can jump straight to it; dots, a counter or arrows alone hide that. On phones previews are optional, but swiping the main picture must work.

Check: At 1280px width, for every gallery with more than one image, count clickable preview images; fail if there are none and the only indicators are dots, an 'x of n' counter or arrows. At 390px width, simulate a horizontal swipe on the main image and fail if the image does not change.

Sources: https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/always-use-thumbnails-additional-images https://baymard.com/research-articles/truncating-product-gallery-thumbnails

### media.real-photos-not-ai-generated: Show real photos of the item, not generated pictures
high | judge | any / detail, list

Item pictures are real photographs of the very thing the customer will receive, not AI-generated or heavily invented images. Pictures that do not match reality set false expectations, which leads to returns and complaints, and visitors lose confidence once they suspect an image was generated.

Check: For each detail page, look at the item pictures. Fail if any picture is marked or obviously recognisable as AI-generated or as an illustration standing in for the real item (impossible details, inconsistent shapes, generic rendered look), or if the site spec records the image source as generated.

Sources: https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates

### media.sharp-images: Use sharp pictures that stay sharp when enlarged
high | measure on the page | any / detail

Item pictures are high-resolution, and the enlarged or zoomed view loads a version detailed enough to inspect materials, small parts and printed text. Grainy or pixelated pictures make the item and the whole site look careless. Phone pages may load lighter pictures first, but fetch the detailed version as soon as the visitor starts to zoom.

Check: For every gallery image compare its natural pixel width with its rendered width multiplied by the device pixel ratio; fail if the natural width is smaller. Then open the enlarged or zoomed view and apply the same test to the image shown there at its enlarged size.

Sources: https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/deprioritize-view-in-room-augmented-reality https://baymard.com/research-articles/ensure-sufficient-image-resolution-and-zoom https://baymard.com/research-articles/furniture-and-home-decor-ux-research https://baymard.com/research-articles/mobile-app-ux-trends https://baymard.com/research-articles/mobile-image-gestures https://baymard.com/research-articles/scale-mobile-product-images-in-landscape https://baymard.com/research-articles/supplement-facts-label-image

### media.show-the-real-service: Show real pictures of the service, not just graphics
high | judge | service / home, detail

A site that sells software or an online service shows what it really looks like in use: actual screen pictures or short looping animations rather than stylised drawings, at least 3 on the home page starting near the top, and one on each feature page with a link to more about what is shown. A video or a try-it demo is a welcome extra, but few people start one, so neither can stand in for pictures.

Check: Count the images on the home page that show the real service in use, as opposed to icons, drawings or abstract graphics, and check the first two screens for one of them. Fail if there are fewer than 3, if a feature page has none, or if the only real view of the service is inside a video.

Sources: https://baymard.com/research-articles/highlight-saas-ui https://baymard.com/research-articles/saas-website-ux-best-practices

### detail.allergen-and-diet-facts: State allergens and diet suitability on every food item
medium | read the content | restaurant, shop / list, detail

Every food, drink or supplement names its key ingredients (with amounts where they matter), the common allergens it contains and which diets it suits, such as vegan or gluten-free, as short words or labelled icons next to the description, not left for the customer to work out. Where the list of such items is long, visitors can also narrow it by these diet and allergen facts.

Check: For each item of a restaurant menu or food shop, look for an allergen statement and a diet label in its fields or text. Fail for each item that has neither.

Sources: https://baymard.com/research-articles/vitamins-and-supplements-launch

### detail.alternatives-and-add-ons: Suggest similar items and add-ons in separate groups
medium | read the content | any / detail

A detail page offers two kinds of suggestion in two separately labelled groups: similar items for visitors for whom this one is not quite right, and items that go with it for those who have decided. Each label says what the group is based on; wording that sounds like the shop's own recommendation is used only when the suggested items are sure to fit the one on the page. Add-on suggestions come from several different categories, and each group links to the category its items belong to.

Check: On each detail page count the related-items sections. Fail if there is none, if a single section mixes items from the same category with items from other categories, or if a section has no heading.

Sources: https://baymard.com/blog/findability-vs-discoverability-ux https://baymard.com/research-articles/ecommerce-compatibility-databases https://baymard.com/research-articles/handling-out-of-stock-products https://baymard.com/research-articles/mobile-app-ux-trends https://baymard.com/research-articles/mobile-ecommerce-search-and-navigation https://baymard.com/research-articles/product-page-suggestions https://baymard.com/research-articles/product-page-suggestions-information

### detail.colour-options-described-in-words: Describe each colour or shade option in plain words
medium | judge | shop / detail

When an item comes in colours or shades whose names are codes or fanciful words, each option also carries a plain description of what the colour actually is (for cosmetics: how light or deep, and the undertone such as warm, cool or neutral), and a picture shows it on real skin or in real use. Fanciful names alone leave buyers guessing and many give up rather than pick wrongly.

Check: Read the option labels of every item that offers colours or shades. Fail when the option names are codes or fanciful words (not ordinary colour words) and no option has a plain-language description of the colour beside it or in its tooltip.

Sources: https://baymard.com/research-articles/health-and-beauty-ux-research

### detail.consistent-spec-labels-and-units: Use the same fact names, order and units on similar items
medium | read the content | any / detail

Items of the same kind list their facts under identical names, in the same order and in the same format, so visitors can compare them reliably. Every number carries its unit of measure, written the same way on every item, because a bare number or a mix of metric and imperial is easily misread; supplier wording is tidied up to this common form rather than copied as it comes.

Check: Group items by category and collect the labels of their fact or specification rows. Fail if two items in one category name the same fact differently, put shared facts in a different order, or if any numeric value (measurement, weight, volume, duration) has no unit or uses a different unit from its neighbours.

Sources: https://baymard.com/blog/product-spec-sheet-ux-design https://baymard.com/research-articles/ecommerce-compatibility-databases

### detail.delivery-and-pickup-options-on-detail: List delivery and pickup options on the detail page
medium | read the content | shop / detail

The detail page tells visitors every way they can receive the item (home delivery, collecting it from a shop or warehouse), how long each takes, what each costs and any condition such as needing two people to carry it. People weighing a large purchase want this before they commit; making them open the cart or checkout to find out, again for every item they compare, wears them down and some give up.

Check: For a site that sells physical goods, read each detail page's sections. Fail when none of them names the ways to receive the item together with a time frame and a cost for each, and no link to that information sits beside the buy button.

Sources: https://baymard.com/research-articles/furniture-and-home-decor-ux-research

### detail.delivery-date-near-buy: Show the expected arrival date beside the buy button
medium | measure on the page | shop / detail

A detail page tells visitors, close to the buy button, on what date or between which dates the item should arrive, together with the order cut-off that the estimate depends on. A delivery speed in working days makes people stop to work out the date themselves, and leaving delivery timing to the checkout fails those who need the item by a certain day.

Check: At 1280px and 390px on a detail page of a delivered item, look within the buy area (the price and main button block) for an arrival date or date range. Fail if none is present, or if the only timing given is a number of days or business days.

Sources: https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/2021-telco-benchmark

### detail.discount-next-to-price: Show a discount once, right beside the price
medium | measure on the page | any / detail

A discount is shown together with the price in the buy area: the old price crossed out and less prominent, the new price unmistakable, and the saving stated as an amount, a percentage or both (if only one, whichever is the bigger number). Sale badges sit there too. The same offer is described only once on the page; if it has to be repeated, the wording is identical so it does not read as a second discount on top of the first.

Check: For each item with both an original and a reduced price, fail if the original price is not struck through or is as prominent as the new one, if no amount or percentage saved is shown, or if the offer text sits away from the price block. Also fail if the page, including any banner, describes the same offer in two or more different wordings.

Sources: https://baymard.com/research-articles/product-page-price-discounts

### detail.faq-on-detail-page: Answer common questions on the detail page
medium | read the content | any / detail

Each important item has a short set of questions and answers written by the business, shown on its detail page as an extension of the description. This keeps the description short while still covering special cases, and unlike a section that waits for customers to post, it is never empty. Where customers can also ask and answer, their answers stay visible because visitors trust them more than the seller's own claims, and staff make sure no question is left hanging.

Check: For each detail page of a featured or best-selling item, look for a faq section with at least one question and answer. Fail if there is none. If the page has a customer questions section, also fail when any question shown there has no answer.

Sources: https://baymard.com/research-articles/product-page-faq-and-qa

### detail.free-delivery-near-buy: Repeat free delivery next to the buy button
medium | measure on the page | shop, restaurant / detail

An offer such as free delivery is stated close to the buy area of every item it applies to, not only in a site-wide banner or header strip that many visitors skip as advertising. Any condition, such as a minimum order value, is written out in the same spot rather than behind an asterisk or a details link, and the claim never contradicts what the cart later charges. It sits just outside the buy area so that area does not get crowded.

Check: If a banner, announcement bar or header mentions free delivery, check each detail page for the same offer within or directly around the buy section; fail if it is absent. Also fail if any free-delivery text ends in an asterisk or a details link without stating its condition next to it.

Sources: https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/10-sales-ux-best-practices https://baymard.com/research-articles/avoid-banners-only-free-shipping https://baymard.com/research-articles/product-page-price-discounts

### detail.instalment-options-near-price: Show pay-in-parts options next to the price of costly items
medium | judge | shop, tour, service / detail

When a business accepts instalments, a pay-later service or financing, its high-priced items say so plainly near the price, not only at the payment step. Visitors who cannot pay the full sum at once look for this early and drop an item when nothing tells them it can be spread out.

Check: Given the site's accepted payment methods and a screenshot of its most expensive detail page: fail when an instalment, pay-later or financing method is accepted but nothing near the price or the buy button mentions it.

Sources: https://baymard.com/research-articles/furniture-and-home-decor-ux-research

### detail.itinerary: Give a step-by-step itinerary for each tour
medium | judge | tour / detail

The detail page lays out the course of the tour in order: what guests will do, where they stop and roughly when. A full account of the experience sets expectations, and people very seldom find such detail too much.

Check: Read the detail page of each tour that has more than one stop or activity. Fail if there is no ordered outline (a timeline, numbered steps or a day-by-day list) that names the stops or activities in sequence; a single promotional paragraph does not count.

Sources: https://baymard.com/research-articles/tours-and-experiences-launch https://baymard.com/research-articles/travel-site-ux-best-practices

### detail.link-compatible-items: Link the items that work with this one
medium | judge | shop / detail

For items that need matching parts or accessories (batteries, lenses, refills, spare parts), the detail page lists and links the items known to work with it. Otherwise visitors must hunt through categories and check specifications one by one, which on a phone is close to impossible.

Check: For each item whose use depends on a compatible part or accessory the site also sells, check the detail page. Fail if it neither lists nor links any compatible item.

Sources: https://baymard.com/research-articles/mobile-ecommerce-search-and-navigation

### detail.materials-making-and-green-claims: Explain materials, how it is made and green claims
medium | judge | shop / detail

A brand that sells its own products says what they are made of, including what is deliberately left out, and how they are produced. Qualities such as organic, recycled or cruelty-free are shown on the product page itself as a badge or a line of text and explained in plain words, as is any filter that uses such a term, with a link to a page that tells the fuller story.

Check: Open each product detail page. Fail if it does not state the materials or ingredients, or if it uses a label such as “eco-friendly” or “sustainable” with no explanation of what that means for this product and no link to a page that explains it.

Sources: https://baymard.com/research-articles/dtc-users-informational-needs https://baymard.com/research-articles/new-research-direct-to-consumer https://baymard.com/research-articles/sustainability-best-practices https://baymard.com/research-articles/vitamins-and-supplements-launch

### detail.option-states-clear: Make selected and unavailable options obvious
medium | measure on the page | shop, restaurant / detail

Among option buttons, the chosen one is marked with strong contrast rather than a thin outline, and options that are out of stock look clearly different from those that can be picked. On phones the buttons are big enough and far enough apart to hit the right one with a thumb.

Check: Click an option button and compare its style with an unselected one; fail if the only change is a thin border or a slight colour shift. Fail if an unavailable option looks the same as an available one. At 390px width, fail if neighbouring option buttons touch or overlap each other's tap area.

Sources: https://baymard.com/research-articles/apparel-ecommerce-ux-research-launch https://baymard.com/research-articles/use-buttons-for-size-selection

### detail.options-marked-and-priced: Mark dish options as required or optional, with prices
medium | measure on the page | restaurant / detail

Add-ons and changes to a dish are offered where the dish itself is shown, not on a further sub-page, and the standard dish can still be ordered as it is. Each group of choices says whether picking one is required, and the extra cost or saving of every option stays visible while the customer chooses.

Check: Open an item that has option groups. Fail if a group does not state whether a choice is required, if an option that changes the price shows no amount next to it, if the options open on a separate page, or if the item cannot be added to the cart while its optional groups are left untouched.

Sources: https://baymard.com/research-articles/food-delivery-and-takeout-quantitative-ux-insights-2026

### detail.options-show-combined-availability: Once one option is picked, mark which others are unavailable
medium | measure on the page | shop, tour / detail

When an item has two linked choices, such as size and colour, choosing one immediately marks the values of the other that are not available in that combination, for instance by crossing out colours missing in the chosen size. This also applies when the size was already picked in a list filter. Otherwise visitors must click every colour in turn to find one in their size, and many give up.

Check: On a detail page with two option groups, pick a value in the first group for which some value of the second group is unavailable (from the spec or stock data). Fail if those unavailable values in the second group still look selectable before they are clicked.

Sources: https://baymard.com/research-articles/apparel-ecommerce-ux-research-launch

### detail.scannable-spec-table: Make tables of facts easy to scan
medium | measure on the page | any / detail

A table of specifications runs in a single column of label-and-value rows, with alternating row shading or lines so the eye can follow a label across to its value. A list of more than 20 rows is split into titled groups of related facts, with the group most visitors look for first. A list longer than two screens also gets a short summary of the key facts on top, while those facts stay in their normal place too.

Check: For each specification table at 1280px width: fail if label-value pairs sit in two or more side-by-side columns; fail if rows have neither alternating backgrounds nor separator lines; fail if there are more than 20 rows and no group headings.

Sources: https://baymard.com/blog/product-spec-sheet-ux-design https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates https://baymard.com/research-articles/spec-sheet-scannability https://baymard.com/research-articles/vitamins-and-supplements-launch

### detail.suggestion-cards-complete: Give suggested items a picture, full name, price and rating
medium | measure on the page | any / detail

Every suggested item on a detail page shows a clear picture of decent size, its complete name without cutting it off or hiding it until hover, its price, and its average rating with the number of ratings; brand and available versions are added where they matter. Phones get the same facts as wide screens. Suggestions missing these are ignored as incomplete, and checking each one means opening another page.

Check: At 1280px and at 390px width, inspect each card in suggestion sections on detail pages. Fail if a card lacks a picture, its title is truncated with an ellipsis or shown only on hover, it lacks a price, or the site has ratings but the card shows none or shows an average without the count; also fail if the phone card shows fewer of these facts than the wide-screen card.

Sources: https://baymard.com/research-articles/product-page-suggestions-information

### detail.title-names-key-feature: Put a key feature into each item's title
medium | judge | any / detail, list

The title on a detail page is the first thing read, so it carries one or more key features of the item (such as its capacity) in plain words, and the most important features follow straight after the title. A bare, vague, misleading or overly technical title makes scanning visitors miss what matters.

Check: Read each item title apart from its page. Fail when the title holds no distinguishing feature (a number with a unit, a size, a type or similar) and could fit several different items, or when it is mainly a code or technical string. Also fail when no short feature summary stands between the title and the long description.

Sources: https://baymard.com/blog/conversion-audit https://baymard.com/blog/ux-design-examples https://baymard.com/blog/ux-writing

### detail.unavailable-item-shows-alternatives: On a discontinued item, lead with alternatives
medium | read the content | any / detail

When an item is gone for good, its page says so clearly at the top or in place of the buy area, and similar items that can be bought are shown right there, above the rest of the content. A bare no-longer-available notice sends visitors to another site even though the page already knows what they are after.

Check: For each item marked discontinued or permanently unavailable, check its detail page. Fail if the status is not stated in the top block, or if no related-items section with available items appears before the description.

Sources: https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/handling-out-of-stock-products

### detail.what-is-included-and-group-size: Say what the price includes and the group size
medium | judge | tour / detail

The detail page spells out what is and is not part of the tour, for example meals and drinks or a stop where food can be bought, and how many people travel in one group. Without these details visitors cannot plan their day and tend to drop the tour.

Check: Read the detail page. Fail if it has no list or sentence stating what the price includes and leaves out (food and drink at the least, for anything that lasts several hours), or if the size of the group is not stated.

Sources: https://baymard.com/research-articles/tours-and-experiences-launch

### media.dimensions-image: Mark the measurements on a picture of the item
medium | judge | shop / detail

For items that must fit a space, such as furniture and home decor, a picture or drawing marks each measurement on the part it belongs to, for every size on offer, and sits close to the written measurements. The numbers in the picture are large enough to read on a phone without zooming, and the picture has alt text that says what it shows.

Check: For items in furniture or home-decor categories that list measurements, look for an image where the measurements are drawn onto the item. Fail if there is none. At 390px width, also fail if the numbers in that image cannot be read without zooming, or if the image has an empty alt attribute.

Sources: https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates https://baymard.com/research-articles/dimensions-measurements-product-size-image https://baymard.com/research-articles/furniture-and-home-decor-ux-research https://baymard.com/research-articles/product-images-descriptive-text

### media.enlarge-images: Let visitors enlarge every item picture
medium | measure on the page | any / detail

Clicking a gallery picture opens a clearly larger view, so visitors can check texture, finish and build quality the way they would by picking the item up in a store. On a wide screen a larger view that fills the screen is usually enough.

Check: At 1280px width click the main gallery image, and also try hovering over it. Fail if no larger view appears, or if the picture in that view is not rendered larger than the inline one.

Sources: https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/ensure-sufficient-image-resolution-and-zoom https://baymard.com/research-articles/furniture-and-home-decor-ux-research https://baymard.com/research-articles/mobile-image-gestures https://baymard.com/research-articles/supplement-facts-label-image https://baymard.com/research-articles/ux-product-image-categories

### media.explain-feature-images: Add a few words to pictures that show a feature
medium | judge | any / detail

Pictures that highlight a feature, a cropped close-up, or a quality that cannot be seen (weather resistance, weight, what fits inside, the model's height and the size worn) carry a few words or a simple graphic saying what is shown. Many visitors study the pictures and skim past the description, so a labelled picture is where they learn about the feature.

Check: Look at each gallery image that is a close-up or a feature shot. Fail if a first-time visitor could not say what it shows or why it matters and no caption, overlay text or graphic explains it. An item with several images and no caption on any of them deserves this check first.

Sources: https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates https://baymard.com/research-articles/apparel-size-information https://baymard.com/research-articles/deprioritize-view-in-room-augmented-reality https://baymard.com/research-articles/product-images-descriptive-text

### media.in-scale-image: Include one picture that shows the item's real size
medium | judge | shop / detail

Each product has at least one picture that shows it beside something of familiar size: a person or a hand, the room or place where it is used, or an everyday object the audience knows. Plain white-background shots and written measurements alone lead visitors to misjudge size and drop suitable items; a video can add to this but does not replace the picture.

Check: Look at all images of the item. Fail if none shows the product together with a person, a hand, its usual surroundings or a common object that gives a sense of its size.

Sources: https://baymard.com/blog/ux-design-examples https://baymard.com/blog/ux-statistics https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates https://baymard.com/research-articles/current-state-ecommerce-product-page-ux https://baymard.com/research-articles/deprioritize-view-in-room-augmented-reality https://baymard.com/research-articles/furniture-and-home-decor-ux-research https://baymard.com/research-articles/human-model https://baymard.com/research-articles/in-scale-product-images https://baymard.com/research-articles/ux-product-image-categories https://baymard.com/research-articles/vitamins-and-supplements-launch

### media.label-extras-not-included: Say clearly when pictured extras are sold separately
medium | judge | shop / detail

When a picture shows things that are not part of the price (optional accessories, a matching piece), words on or right beside that picture state plainly that they are sold separately, and the description repeats it. Vague phrases such as “more options available” and small-print notes do not count, because visitors trust what they see and feel misled later.

Check: For each gallery image that shows more than the item itself, compare it with what the price covers. Fail if anything pictured is not included and no caption or overlay text on that image says it costs extra.

Sources: https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/included-accessories-image https://baymard.com/research-articles/product-descriptions

### media.label-image-in-gallery: Add a readable picture of the ingredients label
medium | judge | shop / detail

For packaged goods judged by what is in them (supplements, food, drinks, cosmetics), the main gallery includes a picture given over to the ingredients or nutrition label: upright, sharp enough to read once enlarged, not a sideways or curved shot of the back of the pack. Its preview is large and distinct enough to recognise as the label. People check the gallery first, the way they would turn a pack over in a shop, and dismiss items whose label they cannot find there.

Check: For each detail page of a packaged consumable, open the gallery. Fail when no picture shows the ingredients or nutrition label, when the label text is rotated or unreadable at the enlarged size, or when its preview is too small to tell that it shows a label.

Sources: https://baymard.com/research-articles/supplement-facts-label-image https://baymard.com/research-articles/vitamins-and-supplements-launch

### media.photo-links-to-shown-items: Let visitors reach the items shown in a large photo
medium | judge | any / home, list

A large atmospheric photo that shows particular items the site sells gives a direct way to those items: they are listed beside the photo, or the photo links to a page of just those items, or to a list where they come first. The link's wording or a small icon tells that it leads to the things in the picture, the items are named so they can be recognised, and one that is no longer offered is marked as such, not silently left out.

Check: For each large promotional photo on the home page or a list page that visibly shows specific items the site offers, follow its link. Fail if the photo is not a link and the items are not listed next to it, or if the depicted items are not the first entries on the page it opens.

Sources: https://baymard.com/research-articles/apparel-search https://baymard.com/research-articles/ecommerce-navigation-best-practice https://baymard.com/research-articles/hit-areas-in-visual-elements https://baymard.com/research-articles/inspirational-product-images-links https://baymard.com/research-articles/return-on-click-investment

### media.show-what-is-included: Show everything the price includes in one picture
medium | judge | shop / detail

When an item comes with accessories or extras at no added cost, one picture in the main gallery shows the item together with all of them, ideally with a short label saying they are included, and the description lists them too. If they are only mentioned further down the page, many visitors assume nothing comes with the item and value it lower.

Check: If the item's description or its list of included things names anything that comes with it, check the gallery images. Fail if no image shows the item together with those things, or if the included things are pictured but named nowhere in the description.

Sources: https://baymard.com/blog/ux-design-examples https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/included-accessories-image https://baymard.com/research-articles/product-descriptions

### media.signpost-hidden-thumbnails: Make it obvious when more gallery previews are hidden
medium | measure on the page | any / detail

If a gallery shows only some of its small previews, it signals clearly that more exist: bold arrows at the ends of the row, a last preview marked with the number of remaining pictures, or a last preview that is visibly cut off. On wide screens simply showing all previews, even in two rows, is the safest choice.

Check: At 1280px and at 390px width, compare the number of gallery images with the number of fully visible previews. If fewer are visible, fail unless the row has a visible arrow control, a last preview with a '+N' count, or a partly cut-off preview at its edge.

Sources: https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/truncating-product-gallery-thumbnails

### media.varied-image-types: Show more than plain white-background shots
medium | judge | shop / detail

Alongside the plain studio shot, an item's gallery includes other kinds of picture that stand in for handling it in a store: the item in use or in its setting, an extreme close-up of material and finish, a close-up of the plugs or fittings that decide whether it will work for the buyer, and, where available, checked photos from customers.

Check: Sort each image of the item into: plain cut-out, in use or in a setting, close-up of material, close-up of connectors or fittings, customer photo. Fail if the item has a single image, or if every image is a plain cut-out.

Sources: https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates https://baymard.com/research-articles/ensure-sufficient-image-resolution-and-zoom https://baymard.com/research-articles/furniture-and-home-decor-ux-research https://baymard.com/research-articles/ux-product-image-categories

### media.video-with-gallery: Put videos in the picture gallery with a play icon
medium | measure on the page | any / detail

Every video (and any 360° view) of an item sits in or right beside the main picture gallery at the top of the detail page, mixed in with the picture previews and marked with a play icon. Videos are not split off into their own tab and not left only further down the page; repeating them lower down as well is fine.

Check: On each rendered detail page find all video embeds. Fail if any video is not inside the gallery block or directly beside it, if videos and pictures are in separate tabs, or if a video preview in the gallery carries no play icon.

Sources: https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/embedding-product-page-videos

### media.worn-items-on-a-person: Show wearable items on a real person
medium | judge | shop / detail

Clothing, shoes, bags, jewellery, watches and cosmetics each have at least one picture of the item worn by a real person, including one plain view where styling such as rolled sleeves or tucked hems does not hide length and fit. Cosmetics are shown on the part of the face where they are worn, not only as colour swatches. Mannequins and drawn figures are a last resort.

Check: For every item in a wearable category, check its images. Fail if none shows the item worn by a person, or if the only worn shots are styled so that length and fit cannot be judged.

Sources: https://baymard.com/blog/conversion-audit https://baymard.com/blog/ux-design-examples https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates https://baymard.com/research-articles/apparel-5-best-practices https://baymard.com/research-articles/apparel-and-accessories-quantitative-ux-insights-2026 https://baymard.com/research-articles/current-state-ecommerce-product-page-ux https://baymard.com/research-articles/health-and-beauty-ux-research https://baymard.com/research-articles/human-model

### detail.description-in-highlights: Present the main features as picture-and-text highlights
low | read the content | any / detail

For the most important or most complex items, the description walks through 2 to 6 key features, each as its own block with a picture or reusable icon, a short heading and one paragraph. Lesser features follow as a plain list under their own heading. Simple items can keep ordinary text and bullets, but a long description is always broken up with headings and never left as one wall of text.

Check: For each featured or best-selling item, inspect the description section. Fail if it is one unbroken text block or bullet list with no sub-headings and no feature blocks (picture or icon plus heading plus text). Also fail if there are more than 6 feature blocks.

Sources: https://baymard.com/research-articles/structure-descriptions-by-highlights

### detail.see-or-sample-in-person: Say where the item can be seen or sampled
low | judge | shop / detail

For costly items whose feel matters (furniture, fabrics, other materials), the detail page tells visitors how to judge the item physically when pictures and text are not enough: a shop or showroom where it is on display, or a way to order a material sample. Some people will not buy such items unseen, and this keeps them from leaving.

Check: For a shop selling furniture, textiles or similar tactile goods that has a physical location or a sample service: fail when the detail page of a high-priced item gives no hint where it can be seen or how to get a sample.

Sources: https://baymard.com/research-articles/furniture-and-home-decor-ux-research

### media.customer-social-photos: Show customers' social media photos of the item
low | judge | shop, tour, restaurant / detail

A detail page can carry a strip of photos that real customers posted on social media, chosen so the item on the page appears in every one. Such pictures show the item in everyday use and from angles the business's own photos miss, so visitors do not have to leave the site to look for them.

Check: If the detail page has a social media photo strip, check each photo: fail if any photo does not show the item of that page. If the business has customer posts of its items but the detail page shows none and has no customer photos in reviews either, report it as a suggestion.

Sources: https://baymard.com/research-articles/10-sales-ux-best-practices
