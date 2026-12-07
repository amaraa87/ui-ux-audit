# Trust and content: 47 rules

Read the contents list, then only the entries that fit the task: search this file for `### <id>`.

## Contents

- content.description-covers-basics (high): Write descriptions that answer the basic questions
- content.how-it-works-steps-options-questions (high): Explain how it works: steps, options, common questions
- content.plan-table-complete-and-explained (high): Show every plan feature and explain each one
- content.prices-easy-to-find-sitewide (high): Show prices on the home, plans and how-it-works pages
- trust.independent-reviews-not-only-testimonials (high): Back up testimonials with independent reviews
- trust.link-ratings-and-badges-to-source (high): Link ratings, awards and review logos to their source
- trust.no-invented-urgency (high): Never show invented countdowns or stock warnings
- trust.no-preselected-extras (high): Never pre-tick paid extras or marketing consent
- trust.same-price-on-every-page (high): Keep the price the same from first sight to summary
- content.about-page-with-story-and-people (medium): Tell who is behind the business on an about page
- content.compatibility-page-easy-to-find (medium): Make it easy to find what your offer works with
- content.explain-icons-and-graphics (medium): Explain every icon, badge and graphic in words
- content.explain-specialist-terms (medium): Use everyday words, and explain any trade term you keep
- content.facts-over-sales-talk (medium): Give concrete facts instead of sales talk
- content.faq-answers-key-questions (medium): Make the FAQ answer what customers really ask
- content.labels-clear-without-context (medium): Word buttons and field labels so they stand alone
- content.line-length-readable (medium): Keep text lines to about 50–75 characters
- content.long-descriptions-in-sections (medium): Split long descriptions into headed sections
- content.mark-hidden-content (medium): Show that folded-away content can be opened
- content.no-empty-sections (medium): Do not show sections that have nothing in them
- content.no-scroll-box-inside-page (medium): Avoid boxes that scroll separately inside the page
- content.plan-table-easy-to-scan (medium): Make the plan and price table easy to scan
- content.readable-font-size (medium): Use text large enough to read on a phone
- content.shortened-list-says-so (medium): Make a shortened list clearly say there is more
- content.simple-design-without-gimmicks (medium): Keep the design simple and skip gimmicks
- content.use-case-and-customer-pages (medium): Show who you serve and how you help each group
- trust.card-fields-set-apart (medium): Box in the card fields and add a security sign
- trust.fit-summary-in-reviews (medium): Summarise in the reviews how items fit
- trust.footer-contact-route (medium): Offer a way to reach you in the footer
- trust.footer-policy-links (medium): Link delivery and return terms directly from the footer
- trust.honest-crossed-out-prices (medium): Show a crossed-out price only if it was really charged
- trust.neutral-decline-wording (medium): Word the “no” option neutrally and keep it readable
- trust.rating-breakdown-shown (medium): Show how the ratings split, not just the average
- trust.real-address-on-a-map (medium): Show your real address, and put it on a map
- trust.reply-to-negative-reviews (medium): Reply to negative reviews, and make replies stand out
- trust.return-policy-easy-to-understand (medium): Write the return policy so it can be grasped in seconds
- trust.return-policy-linked-from-order-page (medium): Link the return and refund policy from the order page
- trust.return-policy-on-detail (medium): Show or link the return policy on the detail page
- trust.review-photos (medium): Let customers add photos to reviews and show them together
- trust.reviews-on-detail-page (medium): Show ratings and reviews on each detail page
- trust.state-disruptions-up-front (medium): Say up front when delivery or service is disrupted
- trust.consent-banner-lets-visitors-refuse (medium): Let visitors reject non-essential cookies in the banner itself
- content.highlight-sparingly (low): Highlight no more than a tenth of the text
- content.notice-bar-not-only-place (low): Do not keep permanent facts only in a notice bar
- content.visual-hierarchy-matches-importance (low): Make important text bigger and bolder than the rest
- trust.recognisable-card-statement (low): Make your charge recognisable on card statements
- trust.reviewer-details-in-reviews (low): Show reviewer details that matter for fit

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. A check describes the whole test: on a live site run the read-only part and report the rest as not tested.

### content.description-covers-basics: Write descriptions that answer the basic questions
high | judge | any / detail

Every item has a description detailed enough to decide on, at the same level across the whole site, because visitors rarely ask and they judge the site by its thinnest description. Where they apply, it states what the item is made of or contains (and notable things it leaves out), each measurement with a label and a unit, and exactly which other products or models it works with.

Check: From the spec, fail any item whose description is empty or a single sentence. Otherwise read the description and check, where relevant to the item type: materials or ingredients, measurements that say what they measure and in which unit, and compatibility named down to the exact model. Fail if a relevant one is missing.

Sources: https://baymard.com/blog/conversion-audit https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/product-spec-sheet-ux-design https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates https://baymard.com/blog/ux-writing https://baymard.com/research-articles/b2b-electronic-components-machinery-launch https://baymard.com/research-articles/ecommerce-compatibility-databases https://baymard.com/research-articles/furniture-and-home-decor-ux-research https://baymard.com/research-articles/product-descriptions https://baymard.com/research-articles/vitamins-and-supplements-launch

### content.how-it-works-steps-options-questions: Explain how it works: steps, options, common questions
high | read the content | service / any

A service whose way of working is new to visitors explains itself on one page in three layers: a few blocks that each pair a heading and a short description with a picture or icon, then the available options side by side in a grid, and last 5 to 7 common questions. Each option carries a name, two or three lines and a clearly visible link to details and prices rather than sitting in a tab, and the answers to the questions are styled apart from them and open on a click.

Check: Find the page or section that explains the process. Fail if it does not exist; if its steps are one text block or have no image or icon; if several options exist but sit in tabs or lack a link to details and prices; or if the page does not end with an faq section, or ends with one of more than 7 entries.

Sources: https://baymard.com/research-articles/3-level-how-it-works-page https://baymard.com/research-articles/new-research-consumables-subscription-services

### content.plan-table-complete-and-explained: Show every plan feature and explain each one
high | measure on the page | service / any

The comparison table shows its full list of features at once, because a list cut short behind a “more” link is taken for the whole and visitors conclude that what they need is not offered. Every feature that is not self-explanatory carries a short explanation in place, as visible text or a tooltip, and links to its own page when one exists.

Check: On the page with the comparison table, fail if any feature rows are hidden behind an expand or “view more” control. Then check each feature label for help text, a tooltip or a link: fail if the labels that use product or trade terms have none, or if the site has a page about a feature and that feature's row does not link to it.

Sources: https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/new-research-digital-subscription-services https://baymard.com/research-articles/saas-benchmark https://baymard.com/research-articles/saas-scannability-plan-matrix https://baymard.com/research-articles/saas-website-ux-best-practices https://baymard.com/research-articles/telco-ux-research

### content.prices-easy-to-find-sitewide: Show prices on the home, plans and how-it-works pages
high | read the content | service, shop / home, list

On a subscription or service site, where prices have no obvious home, the price or a clear starting price appears on the home page, on the plans or packages page and on the page explaining how the service works, styled so it is caught in a quick scan rather than tucked away in small faint text. Visitors who cannot find the cost within a few minutes take it as a sign it is being hidden and leave.

Check: For a service or subscription site, check the home page, the plans or packages page and any how-it-works page. Fail for each of these that shows no price or starting price and no link labelled with the price.

Sources: https://baymard.com/research-articles/new-research-consumables-subscription-services

### trust.independent-reviews-not-only-testimonials: Back up testimonials with independent reviews
high | read the content | any / any

Praise picked by the business is not enough on its own, because visitors assume the unhappy voices were left out. The site also shows a rating or reviews from an outside source that people see as independent, such as a review site or customers' own posts on social media, good and bad alike, with a way to read all of them rather than a chosen handful.

Check: Look at every reviews section on the site. Fail if all review items are owner-entered testimonials with no named outside source, if no item or summary links to an outside review page or social media account, or if the site has no reviews section at all.

Sources: https://baymard.com/research-articles/dtc-benchmark https://baymard.com/research-articles/insurance-ux-research-launch https://baymard.com/research-articles/new-research-direct-to-consumer https://baymard.com/research-articles/tours-and-experiences-launch https://baymard.com/research-articles/tours-and-experiences-reviews https://baymard.com/research-articles/travel-site-ux-best-practices https://baymard.com/research-articles/user-reviews-dtc

### trust.link-ratings-and-badges-to-source: Link ratings, awards and review logos to their source
high | measure on the page | tour / any

Any rating, review-site logo, award badge or “as seen in” logo shown on the site is a working link to the matching page on that outside site: the reviews of that very tour, or the company's profile for awards and endorsements. A badge that cannot be clicked looks broken or staged, and visitors who go searching by hand may end up at a competitor or at the wrong tour.

Check: Find every image or text block that names an outside review site or shows a star or number rating credited to one. Fail each that is not inside a link to that outside site. Then open each link: fail if it lands on the outside site's front page, or on the company's general profile when the rating was shown for one specific tour.

Sources: https://baymard.com/research-articles/tours-and-experiences-reviews https://baymard.com/research-articles/travel-site-ux-best-practices

### trust.no-invented-urgency: Never show invented countdowns or stock warnings
high | measure on the page | any / any

A countdown appears only when it runs down to a real deadline, such as today's order cut-off for a stated delivery day or the true end of a sale, and a low-stock notice only when it comes from the actual stock count. A genuine cut-off is in fact clearer as time remaining than as a clock time. Timers that start over on reload and stock warnings that never change teach visitors to distrust every claim on the site.

Check: Find every countdown and every low-stock or limited-places notice. Reload the page and open it in a fresh session; fail if a countdown starts over or shows a different end time. Fail if a timer or notice is not tied to a stored deadline or stock figure in the site's data.

Sources: https://baymard.com/blog/dark-deceptive-patterns-ecommerce-ux https://baymard.com/research-articles/current-state-of-checkout-ux

### trust.no-preselected-extras: Never pre-tick paid extras or marketing consent
high | read the content | any / contact

Optional extras that cost money (insurance, warranties, add-ons, donations) and consent to newsletters or marketing are never selected in advance: the visitor has to tick them, and each one says plainly what it gives. People who spot a box ticked for them feel tricked, and those who miss it complain or dispute the charge later. Marketing consent, once given, can be withdrawn easily.

Check: List every checkbox, toggle or option that is on by default in the cart and in the order or inquiry form. Fail if switching it off would lower the total, or if it signs the visitor up for emails, messages or a repeating plan.

Sources: https://baymard.com/blog/dark-deceptive-patterns-ecommerce-ux https://baymard.com/research-articles/order-confirmation-page https://baymard.com/research-articles/telco-ux-research

### trust.same-price-on-every-page: Keep the price the same from first sight to summary
high | measure on the page | any / any

The price an item or plan shows on the home page or in a list is the price it shows on its detail page and in the order summary. Where a discount depends on a condition, or the total differs for another reason, the summary names each difference on its own line. An unexplained jump, or a discount that vanishes after the item is chosen, makes visitors doubt every figure on the site.

Check: For 3 items, record the price shown on the list or home page, on the detail page and in the cart or order summary after adding the item with its default options. Fail when the figures differ and the summary has no line explaining the difference.

Sources: https://baymard.com/research-articles/telco-ux-research

### content.about-page-with-story-and-people: Tell who is behind the business on an about page
medium | read the content | any / any

A small or little-known business has an about page, reachable from the main menu, that tells how it started, who founded it and what it stands for, with real photos of the owner and team. Visitors to such sites want to know the people before they buy, and the page then points them on to the main offer.

Check: Look for a page whose purpose is to present the business (about, our story). Fail if none exists, if no first-level menu item leads to it, or if the page has no image. A reviewer can further check that the photos show the real owner or team and that the text says how the business began.

Sources: https://baymard.com/research-articles/dtc-users-informational-needs https://baymard.com/research-articles/new-research-direct-to-consumer https://baymard.com/research-articles/ways-to-instill-trust

### content.compatibility-page-easy-to-find: Make it easy to find what your offer works with
medium | read the content | service, shop / any

When customers need to know whether the offer fits tools or products they already rely on (connected apps, compatible devices, supported systems), a page listing them is linked from the main menu, from the footer and from the home page. People who cannot find it conclude that what they depend on is not supported and drop the offer.

Check: If the site has a page about integrations, compatibility or supported products, fail when it is not linked from the nav section, from the footer section and from at least one home page section.

Sources: https://baymard.com/research-articles/saas-benchmark

### content.explain-icons-and-graphics: Explain every icon, badge and graphic in words
medium | judge | any / detail

Whatever a picture or the page hints at with a graphic, an icon or a site's own badge is spelled out in the item's description in plain language, including its limits (for example how much water a splash graphic really stands for). Sizes are also put in everyday terms, such as fitting in a hand or a bag, alongside the exact numbers.

Check: List the icons, badges and feature graphics shown on the detail page and inside its images. For each, look for a sentence in the description that says what it means. Fail if any is left unexplained.

Sources: https://baymard.com/research-articles/product-descriptions

### content.explain-specialist-terms: Use everyday words, and explain any trade term you keep
medium | judge | any / list, contact

Filter names, field labels and the texts of the order or booking steps use words an ordinary visitor knows; insider terms, abbreviations and the site's own brand names for things are avoided. Where a trade term cannot be avoided, a short explanation, a tooltip or a visual example sits right beside it. People who work in the trade rarely notice which of their daily words outsiders do not know.

Check: List every filter name and option, every field label, and every step or button text of the order or booking flow. A reviewer who does not know the trade marks each term they cannot explain, plus every abbreviation. Fail each marked term that has no helpText, tooltip or example next to it.

Sources: https://baymard.com/blog/product-spec-sheet-ux-design https://baymard.com/blog/user-centered-design https://baymard.com/blog/ux-design-examples https://baymard.com/blog/ux-writing https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/saas-benchmark https://baymard.com/research-articles/telco-ux-research

### content.facts-over-sales-talk: Give concrete facts instead of sales talk
medium | judge | any / detail

Descriptions state specific, checkable things (how many, how big, what is included) rather than vague praise. A little promotional wording is welcome, but a lot of it makes even the solid claims less believable and leaves visitors feeling pushed. Where promotional text is wanted, it sits in its own section apart from the factual description.

Check: Read each item description sentence by sentence and mark each sentence as factual (it names a number, material, inclusion, duration or another checkable detail) or promotional (praise and superlatives with no checkable detail). Fail when promotional sentences outnumber factual ones.

Sources: https://baymard.com/blog/ux-writing

### content.faq-answers-key-questions: Make the FAQ answer what customers really ask
medium | judge | any / any

A business that visitors do not know yet keeps a site-wide questions-and-answers page, linked from the footer under a plain name such as FAQ, that covers what people check before they buy: what the items are made of, how to care for them, delivery, returns and the business itself. Answers are short and easy to scan with bullets and highlighting. A short list that misses the question a visitor came with leaves them without an answer and without a reason to stay.

Check: Find the FAQ page or section. Fail if there is none, if the footer has no link to it named FAQ or similar, if it holds fewer than 5 questions, or if it skips the main topics for this business: what is included or what it is made of, how to use or care for it, delivery or arrival, and cancellation or returns.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/website-usability https://baymard.com/research-articles/new-research-direct-to-consumer

### content.labels-clear-without-context: Word buttons and field labels so they stand alone
medium | judge | any / contact

A button says what will happen when it is pressed, and a field label says exactly what to enter, even when read with nothing else around it. Context-dependent words such as Continue or Back leave people unsure of the consequence, and bare labels such as Code or Phone are ambiguous once a form holds more than one such field. Authors rarely notice the problem themselves, because they already know the intended meaning.

Check: List every button label and field label of each form, stripped of surrounding headings. Fail a button whose label is only a generic word (Continue, Next, Back, OK, Submit, Yes) when pressing it sends, pays, deletes or books something. Fail a field label that repeats within the same form, or that a reviewer cannot answer correctly without reading the section heading.

Sources: https://baymard.com/blog/ux-writing https://baymard.com/research-articles/mobile-checkout https://baymard.com/research-articles/poor-copywriting https://baymard.com/research-articles/return-on-click-investment

### content.line-length-readable: Keep text lines to about 50–75 characters
medium | measure on the page | any / any

Body text runs about 50 to 75 characters per line and never more than 80 (40 for Chinese, Japanese or Korean). Longer lines look daunting and make it hard to find the start of the next line, so visitors skip the text; very short lines break the reading rhythm. Cap the text column at roughly 70ch (about 34em), and break long descriptions into short blocks and bullet lists.

Check: At 1280px, and at 844px wide (a phone held sideways), take every body-text paragraph that wraps to three or more lines and count the characters, spaces included, on its full lines. Fail when the average exceeds 80.

Sources: https://baymard.com/research-articles/line-length-readability

### content.long-descriptions-in-sections: Split long descriptions into headed sections
medium | measure on the page | any / detail

A long description is divided into themed sections, each under a clear and specific heading, with short blocks and bullet lists, so visitors can scan for the part they need; one unbroken block of text gets skipped, most of all on phones. The sections stay together in one place on the page instead of being scattered across it.

Check: At 390px width measure each description text block. Fail when a single block with no heading and no list inside it is taller than one screen (844px), or when description text for the same item appears in two or more separate places on the page with other sections between them.

Sources: https://baymard.com/blog/ux-writing https://baymard.com/research-articles/line-length-readability

### content.mark-hidden-content: Show that folded-away content can be opened
medium | measure on the page | any / any

Whatever is folded away (shortened text, an accordion, tabs, a sub-menu, further pictures) has a visible cue that more exists: an arrow on the control that opens it, a fade at the cut edge of shortened text together with a “read more” link, dots or a counter on a slideshow; menu entries without a sub-menu carry no arrow. Content that matters for the decision and that visitors would not expect a site like this to have is better shown in the open than hidden.

Check: Find every element that toggles hidden content (aria-expanded, details / summary, tab lists, text cut off with overflow hidden, carousels, menu entries with a sub-menu). Fail if the trigger is plain text with no arrow, icon or other visual cue, if cut-off text ends without a fade or a “more” link, or if menu entries with and without a sub-menu look the same.

Sources: https://baymard.com/research-articles/trigger-indicators

### content.no-empty-sections: Do not show sections that have nothing in them
medium | read the content | any / any

A section, tab or link that promises content (reviews, questions, a gallery, current offers) is shown only when there is something in it, or its label makes the emptiness clear, for example with a count of zero. Each click into an empty section feels wasted and lowers trust in the site a little more.

Check: On every page list the sections of type reviews, faq, gallery, list and similar content blocks. Fail if any visible one has zero items, or if a link or tab leads to such an empty section without a count in its label.

Sources: https://baymard.com/research-articles/return-on-click-investment

### content.no-scroll-box-inside-page: Avoid boxes that scroll separately inside the page
medium | measure on the page | any / any

No part of a page scrolls up and down separately inside the page: not a long list of options, not a block of colour choices. Such a box takes over the page scroll, gives no sign that it holds more (phones show no scrollbar), is easy to race through, and can trap a thumb the way embedded maps do. A long list is shortened with a clear “show more” link instead.

Check: At 1280px and at 390px width, find elements in the normal page flow (not dialogs or panels opened on demand) whose vertical overflow is scrollable and whose content is taller than the box. Fail for each one found.

Sources: https://baymard.com/research-articles/allow-search-for-long-filter-options-lists https://baymard.com/research-articles/inline-scroll-areas https://baymard.com/research-articles/macys-filtering-experience https://baymard.com/research-articles/mobile-interactive-color-swatches https://baymard.com/research-articles/telco-ux-research https://baymard.com/research-articles/truncation-design

### content.plan-table-easy-to-scan: Make the plan and price table easy to scan
medium | measure on the page | service / any

A table that compares plans or packages groups related features under clear subheadings, with the group most customers look for placed first. Rows are set apart by lines or alternating shading so the eye can follow a feature across the columns, the plan names and prices stay in view while the table scrolls, and on large screens the table keeps a sensible width instead of pushing labels far away from their values.

Check: Open the page with the comparison table at 1280px and at 1920px width. Fail if it has more than 10 feature rows and no group subheadings; if rows have neither borders nor alternating backgrounds; if, after scrolling to the last row, the plan names and prices are out of view; or if at 1920px the gap between a feature label and the first plan column is wider than the label column itself.

Sources: https://baymard.com/research-articles/new-research-digital-subscription-services https://baymard.com/research-articles/saas-benchmark https://baymard.com/research-articles/saas-scannability-plan-matrix https://baymard.com/research-articles/saas-website-ux-best-practices https://baymard.com/research-articles/user-friendly-comparison-tools

### content.readable-font-size: Use text large enough to read on a phone
medium | measure on the page | any / any

Keep decision-critical text legible at the supported viewports and text sizes.

Check: Inspect essential text in context, including prices, conditions and field labels. Use the collector’s 12 CSS px and 16 CSS px flags as prompts to inspect legibility and hierarchy. Test text resizing independently when making a WCAG 1.4.4 claim.

Sources: https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html https://baymard.com/research-articles/conversion-design

### content.shortened-list-says-so: Make a shortened list clearly say there is more
medium | measure on the page | any / any

A long list of options that is cut short shows 6 to 10 entries first and never hides a single leftover entry. The control that reveals the rest looks like a link, carries a plus or an arrow, and sits directly under its own list with a little extra space around it; fading the last visible entry helps too. Without these cues visitors take the short list for the whole list.

Check: For each list of options that is shortened by default, count the visible and the hidden entries. Fail if fewer than 6 are visible, if exactly 1 is hidden, if the reveal control has neither link styling nor a plus or arrow icon, or if it stands nearer to the next group than to its own list.

Sources: https://baymard.com/research-articles/inline-scroll-areas https://baymard.com/research-articles/macys-filtering-experience https://baymard.com/research-articles/truncation-design

### content.simple-design-without-gimmicks: Keep the design simple and skip gimmicks
medium | measure on the page | any / any

A site can look distinctive while keeping to familiar web patterns, adding a visual element only when it helps visitors reach their goal. Eccentric touches such as a custom mouse pointer, oversized pictures that push everything else out of view, or ornament for its own sake drive some visitors away on the spot and make the offer harder to survey.

Check: At 1280px and at 390px width: fail if the page sets a custom image cursor on the body or on links, or if a hero or decorative picture is taller than the viewport.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/research-articles/conversion-design https://baymard.com/research-articles/new-research-direct-to-consumer

### content.use-case-and-customer-pages: Show who you serve and how you help each group
medium | judge | service / any

A service sold to different kinds of customers has pages showing how it works for each main group (a sector, a profession, a typical situation) and a page naming real customers or worked examples, linked from the menu and from wherever the home page mentions them. General claims and a few short testimonials leave visitors unable to picture the service in their own situation, so they judge it too thin and move on.

Check: For a service business whose description names several customer groups: fail when no page or section speaks to one specific group's needs, or when there is no page with named customers or worked examples beyond short quotes.

Sources: https://baymard.com/research-articles/new-research-digital-subscription-services https://baymard.com/research-articles/saas-benchmark

### trust.card-fields-set-apart: Box in the card fields and add a security sign
medium | measure on the page | any / contact

Where a site takes card details, those fields sit in their own box with a border or background used nowhere else in the form, and a security cue (a padlock icon, a short reassuring line) is inside or right next to that box instead of only in the header or footer. People judge safety by how the payment part looks, and little-known businesses need this far more than famous brands. A plain padlock does the job; no third-party badge is needed.

Check: Only on pages that contain a card-number input. Compare the background and border of the container around the card fields with those of the other field groups on the page; fail if they are the same. Also fail if no padlock icon or security text is found inside or directly beside that container.

Sources: https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/split-testing https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/research-articles/credit-card-form-ux-llbean https://baymard.com/research-articles/customers-perceive-only-parts-of-a-checkout-page-as-being-secure https://baymard.com/research-articles/perceived-security-of-payment-form https://baymard.com/research-articles/site-seal-trust https://baymard.com/research-articles/visually-reinforce-sensitive-fields

### trust.fit-summary-in-reviews: Summarise in the reviews how items fit
medium | measure on the page | shop / detail

For wearable items the reviews section opens with an overall fit score gathered from reviewers, best drawn as a bar on a scale from too small through true to size to too large, so visitors learn whether to size up or down without reading review after review. Each individual review also carries its own fit rating, so people who want the detail can see what the overall score rests on. Working out the consensus from free text is unrealistic once there are more than a few reviews, and people guess wrong.

Check: On a detail page of a clothing or footwear item that has reviews, look at the top of the reviews section for an aggregate fit indicator (a scale or a statement such as runs small or true to size) and at each review for a fit rating. Fail if the aggregate is missing; note as a lesser problem if individual reviews carry no fit rating.

Sources: https://baymard.com/research-articles/apparel-5-best-practices https://baymard.com/research-articles/apparel-provide-aggregate-fit-subscore-in-reviews

### trust.footer-contact-route: Offer a way to reach you in the footer
medium | read the content | any / any

The footer of every page shows, or links in one obvious step to, the ways to reach the business, such as a phone number or chat. Visitors with a last question go to the bottom of the page expecting to find it, and some leave when they see no number and no chat there.

Check: Read the footer section. Fail if it contains neither a phone number, nor a chat or messaging link, nor a clearly named link to the contact page.

Sources: https://baymard.com/research-articles/footer-links-ecommerce

### trust.footer-policy-links: Link delivery and return terms directly from the footer
medium | read the content | shop / any

The footer of every page has its own separate links to the delivery information and to the return policy, worded with the plain words people scan for, not tucked inside a general “Help” or “FAQ” link or behind a playful phrase. Many shoppers scroll straight to the bottom for these terms before they decide, even when the same details are on the item's page.

Check: Only when the site sells goods. Read the footer section's links. Fail if no link label contains the ordinary word for delivery or shipping, if none contains the ordinary word for returns, or if either page can be reached only through a help or questions page.

Sources: https://baymard.com/blog/ecommerce-cro https://baymard.com/research-articles/10-sales-ux-best-practices https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/covid-19-ux-improvements https://baymard.com/research-articles/footer-links-ecommerce https://baymard.com/research-articles/footer-needs-return-shipping-links

### trust.honest-crossed-out-prices: Show a crossed-out price only if it was really charged
medium | read the content | any / list, detail

A crossed-out comparison price appears only when the item was truly on sale at that price for a real, unbroken stretch of time. Made-up earlier prices undermine confidence in every price on the site and break advertising rules.

Check: For every item that has a crossed-out or previous price, check that the value was supplied by the owner and matches a price the item actually carried earlier. Fail if the value was generated or is not found in the item's price history.

Sources: https://baymard.com/blog/dark-deceptive-patterns-ecommerce-ux

### trust.neutral-decline-wording: Word the “no” option neutrally and keep it readable
medium | judge | any / any

Buttons and links for declining, skipping or closing an offer use plain, neutral words and are as easy to read as the accepting option. Wording that makes a visitor feel foolish or guilty for saying no costs the business its credibility at the very moment it asks for commitment.

Check: Collect the labels of every decline, skip, close and unsubscribe control in pop-ups, offers and forms. Fail if a label puts a negative motive or feeling in the visitor's mouth instead of simply naming the action, or if the declining option is markedly smaller or fainter than the accepting one.

Sources: https://baymard.com/blog/dark-deceptive-patterns-ecommerce-ux

### trust.rating-breakdown-shown: Show how the ratings split, not just the average
medium | measure on the page | any / detail, home

At the top of a reviews section a small bar chart shows how many reviews gave each score, open by default. People judge an item from this picture more than from the review texts; without it the first few reviews decide the impression, so a run of praise looks staged and a few complaints look like the whole story. An average with a count does not replace it. With only a handful of reviews (about five or fewer) the chart is left out and the texts speak for themselves.

Check: For each reviews section with more than 5 scored reviews, look above the first review for a breakdown with one bar per score level that is visible without a click. Fail if only an average and a total are shown, if the breakdown is plain text without bars, or if it sits inside a collapsed element. For sections with 5 or fewer reviews, report a breakdown chart as unnecessary.

Sources: https://baymard.com/research-articles/respond-to-negative-user-reviews https://baymard.com/research-articles/user-ratings-distribution-summary https://baymard.com/research-articles/user-reviews-dtc

### trust.real-address-on-a-map: Show your real address, and put it on a map
medium | read the content | any / any

The site states the real street address of the business. An address tells visitors there is nothing to hide, and showing it on a map makes even an unfamiliar place believable, above all when customers come from abroad.

Check: Search the contact page and the footer for a postal address. Fail if there is none. If the site addresses visitors from other countries (more than one language, or tours for travellers), fail as well when no map section shows that address.

Sources: https://baymard.com/research-articles/ways-to-instill-trust

### trust.reply-to-negative-reviews: Reply to negative reviews, and make replies stand out
medium | read the content | any / detail, home

A visible reply from the business under a critical review shows that problems get handled, corrects misunderstandings and reassures later readers. Ideally every negative review gets one; at the least those on the most popular items and on items where complaints pile up. A reply is easy to tell from customer reviews: nested under the review, on a different background, labelled with the business name, its logo or a staff title.

Check: In each reviews section take the reviews with a score of 2 or lower out of 5. Fail if none of them has a reply from the business, and report how many lack one. On the rendered page, also fail if a reply looks the same as a customer review (not nested, same background, no business name or staff label).

Sources: https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/current-state-ecommerce-product-page-ux https://baymard.com/research-articles/desktop-ux-ecommerce https://baymard.com/research-articles/respond-to-negative-user-reviews

### trust.return-policy-easy-to-understand: Write the return policy so it can be grasped in seconds
medium | judge | shop / any

The return policy page opens with a short summary of the basic terms, is broken up with headings and short blocks (icons help), uses everyday words, and says plainly whether a return costs the customer anything, even when returns are advertised as free. Where the terms differ by country, the visitor sees the version for where they are. A policy that is easy to find but reads as one dense block still leaves people anxious enough to buy elsewhere.

Check: Open the return or refund policy page. Fail if it has no summary of the key terms (time limit, condition, who pays) in its first screen, if it is a single block of text without headings, if it relies on legal terms without a plain explanation, or if it advertises free returns without stating whether any fee or deduction applies.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark

### trust.return-policy-linked-from-order-page: Link the return and refund policy from the order page
medium | read the content | any / contact

The terms for sending an order back and getting money returned can be opened from the order or checkout page, close to the summary or the final button. People weigh these terms before they pay and some drop the order when the terms do not satisfy them; how a return goes also decides whether they buy again.

Check: Fail if the site has no page or section stating its return and refund terms (for bookings: its cancellation terms), or if the order or checkout page has no link to it.

Sources: https://baymard.com/blog/cart-abandonment-rate https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/research-articles/furniture-and-home-decor-ux-research https://baymard.com/research-articles/order-returns-ecommerce-ux

### trust.return-policy-on-detail: Show or link the return policy on the detail page
medium | measure on the page | shop, tour, service / detail

A short summary of the return policy, or a clear link to it, sits in the main content of each detail page near the price and the buy button, and not only in the footer. The policy itself is written so an ordinary customer understands it.

Check: On each detail page, search the main content area (outside the nav and the footer) for a link or text about returns or refunds. Fail if it appears only in the footer or nowhere on the page.

Sources: https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/current-state-ecommerce-product-page-ux https://baymard.com/research-articles/ecommerce-quantitative-ux-insights-2026 https://baymard.com/research-articles/furniture-and-home-decor-ux-research

### trust.review-photos: Let customers add photos to reviews and show them together
medium | measure on the page | any / detail

Photos taken by customers show an item in real use and are trusted more than the seller's polished pictures; they also make the reviews themselves look genuine. The review form accepts photos and invites them, each photo appears with its review, all customer photos are gathered in one strip at the top of the reviews section (or reviews can be narrowed to those with photos), and opening one lets the visitor move through every customer photo, not only those of a single review.

Check: Fail if the review form has no image upload field. If any review has photos: fail if they are not shown with their review; fail if there is neither a combined strip of customer photos above the reviews nor a with-photos filter; open one photo at 390px width and fail if next or swipe never reaches a photo from a different review.

Sources: https://baymard.com/research-articles/10-sales-ux-best-practices https://baymard.com/research-articles/allow-navigation-across-reviews-from-reviewer-images https://baymard.com/research-articles/allow-reviewers-to-upload-images https://baymard.com/research-articles/apparel-5-best-practices https://baymard.com/research-articles/deprioritize-view-in-room-augmented-reality https://baymard.com/research-articles/furniture-and-home-decor-ux-research https://baymard.com/research-articles/mobile-ux-ecommerce https://baymard.com/research-articles/user-reviews-dtc

### trust.reviews-on-detail-page: Show ratings and reviews on each detail page
medium | read the content | tour / detail

Ratings and reviews, with the link to their source, appear on each tour's detail page and not only on the home page or inside the booking window. Visitors expect everything about a tour in one place and overlook reviews that are kept elsewhere.

Check: If any page of the site has a reviews section or an outside rating, check each tour detail page for a reviews section or rating of its own. Fail the detail pages that have none.

Sources: https://baymard.com/research-articles/tours-and-experiences-reviews

### trust.state-disruptions-up-front: Say up front when delivery or service is disrupted
medium | judge | any / home

During an unusual period that affects orders (a crisis, a seasonal rush, closures), the site states on the home page and on a page of its own what has changed for delivery times, costs, returns and support, with realistic dates even when they are weeks away. If nothing is delayed it says that too, because visitors will wonder either way.

Check: Ask whether an exceptional period currently affects the business. If it does, fail when the home page carries no statement about delivery or service times, when no separate page explains the situation, or when the stated times are vague (no date or date range).

Sources: https://baymard.com/research-articles/covid-19-ux-improvements

### trust.consent-banner-lets-visitors-refuse: Let visitors reject non-essential cookies in the banner itself
medium | measure on the page | any / any

A cookie or consent banner lets visitors accept or reject anything that is not essential to the service, with both choices in the banner, and it does not sit on top of the content or the control that has keyboard focus.

Check: Load the first page in a fresh session and read the banner without choosing. Fail when the banner has a control to accept and none to reject in the same banner. Tab through the page with the banner still open and fail when the banner covers the focused control (the collector lists these under keyboard.stops[].coveredBy). How the reject choice is worded and styled is judged by trust.neutral-decline-wording. A site that sets only essential cookies needs no banner: report not applicable.

Sources: https://design-system.service.gov.uk/components/cookie-banner/

### content.highlight-sparingly: Highlight no more than a tenth of the text
low | measure on the page | any / any

Emphasis works only while it is rare: as a rule of thumb, at most about 10% of a text is highlighted. Bold suits words people should catch while scanning; italics suit a keyword within one sentence, not scanning; underline is kept for links; capital letters fit a single short word, not several words in a row; coloured text or a coloured background uses few, soft colours that keep the words readable.

Check: Per text section, divide the number of characters inside bold, italic, coloured, background-highlighted or all-capitals runs by all characters of body text; fail above 10%. Also fail any run of more than two consecutive words in capitals inside body text, and any underlined text that is not a link.

Sources: https://baymard.com/research-articles/highlighting-text-online

### content.notice-bar-not-only-place: Do not keep permanent facts only in a notice bar
low | judge | any / any

A notice bar is for temporary news. A fact that always holds, such as free delivery or the delivery terms, also lives in a permanent spot (a footer link, the detail page, an information page). Many visitors overlook a site-wide bar however bold it is, and a bar that never changes stops drawing the eye on the day something new needs it.

Check: Read every notice bar on the site. Fail if its message is a standing fact, not a dated or temporary one, or if the fact it states (for example free delivery) appears nowhere else: not on a detail page, not on an information page and not behind a footer link.

Sources: https://baymard.com/blog/banner-ui https://baymard.com/research-articles/footer-needs-return-shipping-links

### content.visual-hierarchy-matches-importance: Make important text bigger and bolder than the rest
low | measure on the page | any / any

Text is sized and weighted by importance across the site: the page's main heading stands out most, section headings come next and body text after them, so visitors grasp a page's structure at a glance.

Check: On each page at 1280px and at 390px width, read the computed font size and weight of the main heading, the section headings and the body text. Fail if a lower level is as large as or bolder than a higher one, or if body text outweighs a heading.

Sources: https://baymard.com/blog/ux-design-principles

### trust.recognisable-card-statement: Make your charge recognisable on card statements
low | judge | shop, service / any

The name that appears on customers' card statements is one they will connect with the purchase, such as the site's web address, and that address leads to a short page saying who the business is, why the customer was charged, how to cancel and how to get in touch. Customers who cannot place a charge dispute it with their bank even when the sale was genuine.

Check: Ask the owner for the name shown on card statements and compare it with the site's name and address. Fail if it is a legal or unrelated name customers would not recognise, or if no page explains charges, cancellation and contact for someone who does not remember the purchase.

Sources: https://baymard.com/research-articles/lower-your-chargeback-rate

### trust.reviewer-details-in-reviews: Show reviewer details that matter for fit
low | judge | shop, tour, service / detail

Where an item works differently from person to person (for example by skin type, hair type, age or eye colour), the review form asks reviewers for those few traits and each review shows them, so visitors can find feedback from people like themselves. A star rating alone tells them little when results depend on the person.

Check: For items whose fit or effect depends on the person, open the reviews and the review form. Fail if the form collects no trait relevant to that kind of item and no review displays such a trait next to the text.

Sources: https://baymard.com/research-articles/apparel-and-accessories-quantitative-ux-insights-2026 https://baymard.com/research-articles/health-and-beauty-ux-research
