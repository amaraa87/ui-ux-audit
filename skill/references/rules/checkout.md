# Checkout, booking, inquiry and accounts: 60 rules

Read the contents list, then only the entries that fit the task: search this file for `### <id>`.

## Contents

- account.cancel-as-easy-as-signup (high): Make cancelling as easy as signing up
- account.no-sign-in-wall-before-browsing (high): Do not require an account just to look around
- account.order-tracking-details-on-site (high): Show all tracking details on your own order page
- account.return-to-place-after-sign-in (high): After sign-in, bring people back to where they were
- checkout-inquiry.available-dates-visible (high): Show which dates are free before visitors click
- checkout-inquiry.back-button-previous-step (high): Make the browser Back button go one step back
- checkout-inquiry.confirmation-page-essentials (high): Confirm the order clearly on its own page
- checkout-inquiry.edit-items-in-cart (high): Let customers edit an item's options in the cart
- checkout-inquiry.full-cost-before-form (high): Show the full cost before the form starts
- checkout-inquiry.guest-option-prominent (high): Make the no-account option a clear button at the top
- checkout-inquiry.no-forced-account (high): Let people order or book without an account
- checkout-inquiry.review-step-easy-to-check (high): Make the review step easy to check and clearly unfinished
- checkout-inquiry.start-button-leads-to-information (high): Do not ask for personal details right after “start”
- account.account-menu-main-links-stand-out (medium): Set the main account links apart in the account menu
- account.cancellation-confirmed-clearly (medium): Confirm a cancellation clearly, including the money
- account.cancellation-requested-status (medium): Show a clear status right after a cancellation request
- account.clear-order-status (medium): Show each order's true status and how to cancel
- account.dashboard-consistent-cards (medium): Style every account overview box the same way
- account.edit-saved-card (medium): Let customers edit a saved card, not only delete it
- account.offer-account-after-completion (medium): Offer an account only after the order is placed
- account.order-list-shows-contents (medium): Show what each order contains in the order list
- account.order-status-up-front (medium): Lead the account page with current orders and their status
- account.password-show-and-rules-upfront (medium): Let people see their password and its rules before sending
- account.return-options-side-by-side (medium): Show every way to return an item side by side
- account.return-status-always-explained (medium): Say when an order can no longer be returned
- account.short-sign-up (medium): Ask only for email and password when someone signs up
- account.simple-password-rules (medium): Ask only for a minimum password length
- account.simple-sign-in (medium): Keep sign-in simple and password recovery close by
- checkout-inquiry.apply-discounts-automatically (medium): Apply discounts the customer qualifies for automatically
- checkout-inquiry.booking-calendar-links-to-details (medium): Link the booking calendar to each tour's details
- checkout-inquiry.change-or-cancel-after-submit (medium): Let customers change or cancel right after ordering
- checkout-inquiry.confirm-doubtful-delivery-address (medium): Check the delivery address before the order is placed
- checkout-inquiry.delivery-date-not-speed (medium): Say when the order arrives, not how long delivery takes
- checkout-inquiry.feedback-after-main-button (medium): Show at once that the main button was pressed
- checkout-inquiry.finished-steps-show-summary (medium): Show what was entered in each finished step
- checkout-inquiry.gift-recipient-address (medium): Ask for the recipient's address once an order is a gift
- checkout-inquiry.linear-steps (medium): Keep multi-step forms a straight path forward
- checkout-inquiry.mark-order-as-gift (medium): Let customers mark an order as a gift
- checkout-inquiry.more-than-one-payment-method (medium): Offer more than one way to pay
- checkout-inquiry.no-offers-inside-the-flow (medium): Keep offers and sign-ups out of the order form
- checkout-inquiry.one-choice-for-unavailable-items (medium): Let customers set one rule for items that run out
- checkout-inquiry.order-summary-at-payment (medium): Keep the order summary in reach while paying
- checkout-inquiry.pay-button-names-next-step (medium): Make each main button say what happens next
- checkout-inquiry.payment-conditions-early (medium): State payment limits and instalment terms early, in plain words
- checkout-inquiry.pickup-and-delivery-instructions (medium): Tell customers what happens after they order
- checkout-inquiry.pickup-and-delivery-together (medium): Offer pickup and delivery together in the order form
- checkout-inquiry.quantity-plus-minus-buttons (medium): Change quantity with plus and minus buttons
- checkout-inquiry.review-edit-in-place (medium): Let customers fix details on the review step itself
- checkout-inquiry.show-effect-of-choice-nearby (medium): Show the effect of a choice at once, beside it
- checkout-inquiry.step-indicator-matches-flow (medium): Show the real steps and make earlier ones clickable
- checkout-inquiry.ticket-types-and-extras-explained (medium): Explain each ticket type and what its price covers
- account.dashboard-icons-with-labels (low): Give every account feature an icon plus its name
- account.loyalty-points-clear (low): Show loyalty points, their value and their history
- account.newsletter-frequency-choice (low): Say how often you email and let people choose
- account.optional-extra-sign-in-security (low): Offer optional two-step sign-in in the account settings
- account.save-button-for-account-changes (low): Give account settings one clear Save button
- checkout-inquiry.cart-suggestions-relevant-only (low): Suggest only items that clearly go with the cart
- checkout-inquiry.confirmation-next-steps (low): Give useful next-step details on the confirmation page
- checkout-inquiry.pick-delivery-day (low): Let customers choose their delivery day
- checkout-inquiry.pickup-point-on-map (low): Let customers pick a pickup place on the map

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. A check describes the whole test: on a live site run the read-only part and report the rest as not tested.

### account.cancel-as-easy-as-signup: Make cancelling as easy as signing up
high | judge | shop, service / any

Where a site sells a subscription, membership or other repeating charge, the customer can cancel it online by themselves through a direct link in their account, in no more steps than signing up took. A free trial never turns into a paid plan without a reminder beforehand that carries a link to cancel. Hiding the way out leads to disputes and refunds, and regulators now fine it.

Check: If the site offers any repeating plan, count the screens needed to sign up and those needed to cancel. Fail if there is no cancel control in the account area, if cancelling is only possible by phone, email or chat, or if it takes more steps than signing up. Fail if a trial becomes paid with no reminder message set up.

Sources: https://baymard.com/blog/dark-deceptive-patterns-ecommerce-ux

### account.no-sign-in-wall-before-browsing: Do not require an account just to look around
high | read the content | any / any

Visitors can see what is offered, the details of each item, prices and how the service works without signing up or handing over an email address. Where an account is truly needed, it is asked for only at the step that requires it, and the sign-up states plainly whether it also brings marketing emails, since people assume it does. A wall that appears while someone is still exploring sends them to a competitor.

Check: List the pages and actions that require sign-in or an email address. Fail if any page showing items, item details, prices, plans, a how-it-works explanation or a quiz requires it before the visitor has chosen to order.

Sources: https://baymard.com/research-articles/meal-kits-launch

### account.order-tracking-details-on-site: Show all tracking details on your own order page
high | measure on the page | shop, restaurant / any

The order tracking page on the site itself gives the expected delivery date (updated as it narrows), a progress bar of the order stages from before shipping to delivery, the delivery company's name, the tracking number as a working link to that company's page, the detailed shipping history and a summary of what the package holds. Tracking links in e-mails open this page, which links back to the order, instead of dropping customers on an outside page with no way back.

Check: Open the tracking view of a shipped test order. Count which of the six are present: expected delivery date, stage progress bar, carrier name, tracking number rendered as a link, event history, item pictures or names. Fail if any is missing, or if the tracking link only leads off-site with no way back to the order.

Sources: https://baymard.com/research-articles/accounts-and-self-service-ux-research-2026 https://baymard.com/research-articles/integrate-tracking-info

### account.return-to-place-after-sign-in: After sign-in, bring people back to where they were
high | measure on the page | any / any

After signing in, signing up or resetting a password, the visitor lands where they said they wanted to go (the link they clicked) or, if they named no destination, back on the page they were on; never on the home page, an account overview or a promotion. This matters most in the middle of an order, where a password reset has to lead back into the order flow. Opening sign-in as a panel over the current page avoids the detour altogether.

Check: Signed out, open an item page, use the sign-in link and sign in; fail if the page shown afterwards is not that item page. Signed out, click an account link such as past orders and sign in; fail if a different page opens. Start an order and reset the password from its sign-in step; fail if the reset does not end back in the order flow.

Sources: https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/research-articles/account-sign-in-flows https://baymard.com/research-articles/current-state-accounts-selfservice

### checkout-inquiry.available-dates-visible: Show which dates are free before visitors click
high | measure on the page | tour / detail, contact

The date picker marks at a glance which days can be booked and which are closed, out of season or sold out, so nobody has to try one date after another. A list of dates or events likewise flags the sold-out ones before the visitor clicks through.

Check: Open the date picker of a bookable item that has at least one unavailable day in the coming two months. Fail if unavailable days look the same as available ones, or if the status is revealed only after a day is selected. In lists of dated items, fail if a sold-out entry carries no label in the list itself.

Sources: https://baymard.com/research-articles/event-ticketing-ux-research-launch https://baymard.com/research-articles/new-research-travel-accommodations https://baymard.com/research-articles/tours-and-experiences-launch

### checkout-inquiry.back-button-previous-step: Make the browser Back button go one step back
high | measure on the page | any / contact

Inside a multi-step form the browser's Back button opens the step the visitor saw just before, with their entries still filled in, even when all steps technically live on one page. People treat each step as a page of its own and use Back to correct earlier entries; being thrown to the cart or out of the form, or finding the fields empty, is unexpected.

Check: Complete step 1 of a multi-step form, wait for step 2 to show, then trigger the browser's history back. Fail if anything other than step 1 of the same form is shown (for example the cart, the previous page or an empty form start), or if the values typed in step 1 are gone.

Sources: https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/research-articles/accommodations-split-view https://baymard.com/research-articles/accordion-checkout-usability https://baymard.com/research-articles/back-button-expectations https://baymard.com/research-articles/food-delivery-takeout-launch https://baymard.com/research-articles/insurance-ux-research-launch

### checkout-inquiry.confirmation-page-essentials: Confirm the order clearly on its own page
high | measure on the page | any / contact

After the last button the visitor lands on a confirmation that plainly says the order, booking or request went through and shows a reference number, a summary of what was ordered, when to expect it, and a note that a confirmation email was sent, naming the address it went to so a typing slip is noticed. The email carries the full details, not just a thank-you.

Check: Submit a test order or request. Fail if the resulting view lacks any of: a success message, a reference number, a summary of the submitted items or details, an expected date or time, and the email address the confirmation was sent to. Count the missing ones.

Sources: https://baymard.com/blog/audit-checkout-flow-hidden-friction https://baymard.com/research-articles/order-confirmation-page

### checkout-inquiry.edit-items-in-cart: Let customers edit an item's options in the cart
high | measure on the page | restaurant / contact

An item with chosen options, such as toppings, extras or a size, can be changed straight from the cart through a clear edit link on that item. If the only route is to delete the item and build it again, many customers decide the order is not worth the trouble.

Check: Add an item that has selectable options to the cart, open the cart and look for an edit control on that line. Fail if the options can only be changed by removing the item and adding it again.

Sources: https://baymard.com/research-articles/food-delivery-and-takeout-quantitative-ux-insights-2026 https://baymard.com/research-articles/food-delivery-takeout-launch

### checkout-inquiry.full-cost-before-form: Show the full cost before the form starts
high | measure on the page | any / detail, contact

Before a visitor starts the order or booking form they can see what they will pay in total: delivery, taxes and every compulsory fee are shown, or clearly estimated with a word on how, on the detail page and in the cart or price summary. No charge is first revealed at the payment or review step. Costs that surface late are the leading reason people walk away, and they come across as a trick.

Check: Walk through the flow as a first-time visitor. Note the total and every charge shown in the cart or on the first step, then compare with the total shown before the last button. Fail if a charge appears later that was neither listed nor estimated at the start, or if no total is shown at the start at all.

Sources: https://baymard.com/blog/audit-checkout-flow-hidden-friction https://baymard.com/blog/cart-abandonment-rate https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/blog/dark-deceptive-patterns-ecommerce-ux https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/payment-ux https://baymard.com/blog/reduce-cart-abandonment https://baymard.com/blog/ux-design-examples https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/cart-abandonment https://baymard.com/research-articles/event-ticketing-ux-research-launch https://baymard.com/research-articles/food-delivery-and-takeout-quantitative-ux-insights-2026 https://baymard.com/research-articles/insurance-ux-research-launch https://baymard.com/research-articles/mobile-ecommerce-checkout-forms https://baymard.com/research-articles/new-research-travel-accommodations https://baymard.com/research-articles/office-depot-order-review-experience

### checkout-inquiry.guest-option-prominent: Make the no-account option a clear button at the top
high | measure on the page | any / contact

When a flow starts with a choice between signing in and continuing without an account, the no-account path is a real button with a label that plainly says so, as strong as the sign-in button, placed above the sign-in fields and offered before any email is asked for. A text link, a vague label or a spot below the sign-in form gets overlooked, which is as bad as not offering it; on a phone the keyboard that opens for the sign-in field can cover an option placed low.

Check: At 390px width open the first step of the order or booking flow. If sign-in fields are present, find the option to continue without an account; fail if there is none, if it is a plain text link, if it sits below the sign-in fields or outside the first screen, if it only appears after an email is typed, or if its label is generic (for example only “Continue”).

Sources: https://baymard.com/blog/audit-checkout-flow-hidden-friction https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/blog/conversion-audit https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/reduce-cart-abandonment https://baymard.com/blog/split-testing https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/research-articles/10-sales-ux-best-practices https://baymard.com/research-articles/make-guest-checkout-prominent https://baymard.com/research-articles/mobile-checkout https://baymard.com/research-articles/mobile-ecommerce-checkout-forms

### checkout-inquiry.no-forced-account: Let people order or book without an account
high | read the content | any / contact

A visitor can always finish an order, booking or inquiry without creating an account or signing in. Many people refuse to register just to buy once, and a forgotten password must never block someone whose email already has an account.

Check: Look at every page whose main job is a form (inquiry, booking, order, checkout). Fail if the page can only be reached or submitted after signing in, or if its form has a required field of type password or a required sign-up step.

Sources: https://baymard.com/blog/audit-checkout-flow-hidden-friction https://baymard.com/blog/cart-abandonment-rate https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/blog/dark-deceptive-patterns-ecommerce-ux https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/reduce-cart-abandonment https://baymard.com/blog/split-testing https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/checkout-flow-average-form-fields https://baymard.com/research-articles/current-state-of-checkout-ux https://baymard.com/research-articles/delayed-account-creation https://baymard.com/research-articles/make-guest-checkout-prominent https://baymard.com/research-articles/password-requirements-and-password-reset

### checkout-inquiry.review-step-easy-to-check: Make the review step easy to check and clearly unfinished
high | measure on the page | shop, tour, service, restaurant / contact

Where a flow has a final review step, it shows everything entered and chosen in an easy-to-scan form: the address on several lines, the e-mail address, a tidily formatted phone number, the last four card digits with the expiry date, the expected arrival date, each item with a small picture and quantity, a cost breakdown and the total as the most prominent amount. It adds no new costs or details and no offers. The button that places the order is visible at the top of the step, or stays in view, so the review is not mistaken for the confirmation.

Check: On the review step, at 1280px and 390px width, check that the entered address, e-mail, payment summary, item pictures with quantities, cost breakdown and total are all present, and that the place-order button is visible without scrolling or is sticky. Fail if any is missing, if the total is smaller than another amount, or if an offer or a new charge appears for the first time on this step.

Sources: https://baymard.com/blog/payment-ux https://baymard.com/research-articles/office-depot-order-review-experience

### checkout-inquiry.start-button-leads-to-information: Do not ask for personal details right after “start”
high | measure on the page | service / home, contact

The main button of a service site, whatever its wording (“get started”, “choose your plan”), opens what visitors expect next: more about the service, the plans, or the first step of choosing, never a form that asks for an e-mail address or an account. Personal details are asked for as late as possible, ideally at checkout or once the choosing steps are done and no sooner than two or three views after the button, though a postcode to check the service area is fine.

Check: From the home page and from the page that explains the service, click the main button. Fail if the next view requires a name, e-mail address, phone number or account before any plan, price or option is shown, or if it opens with a promotion that the button's wording did not announce. A single field for a postcode or area does not count.

Sources: https://baymard.com/research-articles/consumables-subscriptions-cta https://baymard.com/research-articles/meal-kits-launch

### account.account-menu-main-links-stand-out: Set the main account links apart in the account menu
medium | measure on the page | shop, service / any

The menu that opens from the account link puts the everyday tasks (orders and tracking, returns, saved cards, addresses, password, help) first and styles them differently from lesser entries such as promotions, store cards or optional programmes, which follow in their own group with a lighter style. The link to the account overview page comes first and is the most prominent, so anyone who does not spot their task starts there.

Check: Open the account menu at 1280px width and count its links. If there are more than 5, fail when all links share one style with no divider, heading or column separating the main tasks from promotional or optional entries, or when the account overview link is not the first entry.

Sources: https://baymard.com/research-articles/account-drop-down-structure

### account.cancellation-confirmed-clearly: Confirm a cancellation clearly, including the money
medium | measure on the page | any / contact

When a customer cancels an order or booking, the page shows straight away, in large clear text, that the cancellation went through and whether they were charged or will get money back; the order status changes at once and an email with the details follows. People cancelling worry about timing and payment, and silence sends them to the phone.

Check: Cancel a test order or booking. Fail if the next screen does not state the cancellation plainly, does not say what happens with the payment, or if the order status still shows the old state after a reload.

Sources: https://baymard.com/blog/user-centered-design

### account.cancellation-requested-status: Show a clear status right after a cancellation request
medium | measure on the page | shop, restaurant, service, tour / any

When a cancellation cannot be confirmed instantly, the order status changes at once to a lasting state such as cancellation requested, with a plain note on when and how the outcome will be sent and whether money was charged or will be refunded. Old statuses such as processing or an arrival date are removed so nothing contradicts it, an e-mail confirms the request straight away, and a second one gives the final outcome.

Check: Request a cancellation on a test order, close any pop-up and reload the order page. Fail if the page does not show a lasting cancellation status, if it still shows processing or an arrival date, if no timeline for the outcome is given, or if the payment effect is not stated.

Sources: https://baymard.com/research-articles/cancellation-requested-order-state

### account.clear-order-status: Show each order's true status and how to cancel
medium | judge | shop, restaurant / any

A customer's order page states plainly where each order stands (received, being prepared, sent, delivered, cancellation requested, cancelled), with tracking details once it is on its way. While cancelling is still possible the option is easy to find, and after a request the page does not keep showing a delivery date that contradicts it. Checking an order is the main reason people open their account, and missing or conflicting states send them to customer service.

Check: Open the order history or order page for orders in different states, including one with a cancellation request. Fail if any order lacks a clear status, if a sent order has no tracking information, if the cancel option is missing or hidden while cancelling is still allowed, or if a cancelled or cancel-requested order still shows an arrival date as if nothing changed.

Sources: https://baymard.com/research-articles/ecommerce-quantitative-ux-insights-2026 https://baymard.com/research-articles/new-research-accounts-self-service

### account.dashboard-consistent-cards: Style every account overview box the same way
medium | measure on the page | shop, service / any

On an account overview made of boxes, every box uses the same pattern: a clearly visible heading, the same font sizes, the same kind of link or button and no picture or colour that makes one box shout louder than the rest. Boxes hold links to each feature rather than the feature's full data, so the page stays short, and no adverts or promotions sit among them; if any must appear, they go below and look clearly separate.

Check: On the account overview page, compare all boxes: fail if headings differ in size or style, if some boxes use buttons and others text links for the same kind of action, if only some carry large pictures or coloured backgrounds, or if a promotion sits among or above the feature boxes.

Sources: https://baymard.com/research-articles/cards-dashboard-layout

### account.edit-saved-card: Let customers edit a saved card, not only delete it
medium | measure on the page | shop / any

A saved payment card can be edited in the account, at least its expiry date, through a clearly visible edit control. When delete is the only action, customers search for a while and then have to remove the card and type every detail in again.

Check: On the saved payment methods page of a test account with a stored card, look for an edit or update control on the card. Fail if the only actions offered for a stored card are delete or remove.

Sources: https://baymard.com/research-articles/accounts-and-self-service-ux-research-2026 https://baymard.com/research-articles/ecommerce-quantitative-ux-insights-2026 https://baymard.com/research-articles/editing-credit-card-ux-research https://baymard.com/research-articles/new-research-accounts-self-service

### account.offer-account-after-completion: Offer an account only after the order is placed
medium | read the content | any / contact

The invitation to create an optional account waits until the order or booking is complete: on the confirmation page it needs only a password and can name a few concrete benefits, such as not retyping details next time and seeing past orders and their status. Asking at the start or in the middle distracts people, makes the form feel longer and can look like registration is required; a short note at the start that an account can be made at the end is enough.

Check: Fail if a field of type password or a create-account prompt appears in any form section that comes before the confirmation page. Also fail if the confirmation page invites account creation but lists fewer than 3 concrete benefits.

Sources: https://baymard.com/blog/audit-checkout-flow-hidden-friction https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/blog/dark-deceptive-patterns-ecommerce-ux https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/reduce-cart-abandonment https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/research-articles/current-state-of-checkout-ux https://baymard.com/research-articles/delayed-account-creation https://baymard.com/research-articles/order-confirmation-page https://baymard.com/research-articles/post-checkout-ux-best-practices

### account.order-list-shows-contents: Show what each order contains in the order list
medium | measure on the page | shop / any

The list of past orders shows, for every order without any click, a small picture and the name of the items, the date, the total and the current status. An order number and date alone, or details folded away, force customers to open order after order to find the one they want to track, return or buy again.

Check: Open the order list page of a test account with several orders. Fail if any order row shows only an order number, date or total without at least one item name or item picture visible by default, or if item details appear only after expanding the row.

Sources: https://baymard.com/research-articles/accounts-and-self-service-ux-research-2026

### account.order-status-up-front: Lead the account page with current orders and their status
medium | measure on the page | shop / any

The customer account opens with open or recent orders in view straight away, because most people come there to check on an order. Each order, and each return, shows where it stands as a series of milestones (for a return: received, refund issued), so customers do not have to ask.

Check: Sign in as a test customer with an open order and open the account page. Fail if the order is not visible without a further click, or if an order or a return shows no status steps.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices

### account.password-show-and-rules-upfront: Let people see their password and its rules before sending
medium | measure on the page | shop, service / contact

Every field where a password is created, changed or reset has a control to show the typed characters, and any requirement the password must meet is written next to the field before the visitor submits, not revealed for the first time in an error. Masked input with hidden rules turns a quick reset into repeated failed attempts.

Check: On sign-up, change-password and reset-password forms, check each input of type password. Fail if no show or hide control is attached to it, or if a requirement message appears only after a rejected submission and was not visible beside the field beforehand.

Sources: https://baymard.com/research-articles/accounts-and-self-service-ux-research-2026

### account.return-options-side-by-side: Show every way to return an item side by side
medium | judge | shop / any

When a business accepts returns in more than one way (by post, by dropping off in its shop or at a collection point, by pickup), the return flow and the help pages present all of them as equal choices with the same prominence, each with its cost and how soon the money comes back, and at least one free option where possible. The refund choices are equally visible too, including money back to the original payment method.

Check: Look at the online return flow, or the return policy page if there is no flow. Fail if an in-person or drop-off option exists but is shown only as small print or after the postal option, if options lack cost or refund timing, or if refund to the original payment method is hidden behind a link while other refund choices have selectable buttons.

Sources: https://baymard.com/research-articles/accounts-and-self-service-ux-research-2026 https://baymard.com/research-articles/promote-in-store-returns

### account.return-status-always-explained: Say when an order can no longer be returned
medium | measure on the page | shop / any

Every order in the account says whether it can still be returned and until when. When the return period has ended, the order says so in plain text in the place where the return button used to be, instead of the button silently disappearing and leaving customers to hunt through the policy.

Check: On the order list and order detail pages, check an order inside the return period and one outside it. Fail if the older order shows neither a return button nor any text about return eligibility or the end date of the return period.

Sources: https://baymard.com/research-articles/accounts-and-self-service-ux-research-2026

### account.short-sign-up: Ask only for email and password when someone signs up
medium | read the content | any / any

Creating an account takes an email, which doubles as the sign-in name, and one password; other details are asked later, once the account is in use. The form does not turn down ordinary passwords with composition rules (it may warn that one is weak; sites guarding money or private records are the exception), adds no picture puzzle unless spam truly demands it, and signs the new customer in straight away instead of making them activate and sign in again. If the email already has an account, the form says so at once and offers sign-in and a password reset, and it gives a reason or two for signing up.

Check: Count the fields of the sign-up form; fail if there are more than 3, or if it contains a user-name field, a captcha, or profile fields such as birth date or country. Also fail if the flow is set up to require email activation or a second sign-in before first use.

Sources: https://baymard.com/blog/split-testing https://baymard.com/research-articles/delayed-account-creation https://baymard.com/research-articles/order-confirmation-page https://baymard.com/research-articles/simplifying-sign-up

### account.simple-password-rules: Ask only for a minimum password length
medium | measure on the page | any / any

Where visitors create a password, the only hard rule is a minimum length of 6 to 8 characters: no forced mix of capitals, digits and symbols, no ban on particular characters and no tight upper limit, because every extra rule makes the password harder to recall on the next visit and the reset e-mail is where many people give up. A longer password may be suggested but not forced, and before loosening the rules the site protects accounts on its own side, for example by limiting sign-in attempts.

Check: On each form where a password is created, try (a) eight lowercase letters and (b) a 30-character phrase with spaces and symbols. Fail if either is refused, or if the rules shown at the field demand capitals, digits or symbols.

Sources: https://baymard.com/research-articles/meal-kits-launch https://baymard.com/research-articles/password-requirements-and-password-reset

### account.simple-sign-in: Keep sign-in simple and password recovery close by
medium | measure on the page | any / any

Sign-in is found at the top right of the page and opens in place rather than on a separate page. The account name is the visitor's email and the field is labelled so; a link for a forgotten password sits right beside or under the password field; any special password format is restated when a sign-in fails; and visitors stay signed in for at least 14 days, with the password asked again only before sensitive changes.

Check: At 1280px width fail if no sign-in link is in the top right area of the page. On the sign-in form fail if the first field is labelled as a user name while accounts are identified by email, or if no password-reset link is directly next to or below the password field. After signing in, fail if the session is set to end in under 14 days. Count the failed points.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/blog/user-centered-design https://baymard.com/research-articles/simplifying-sign-in https://baymard.com/research-articles/simplifying-sign-up

### checkout-inquiry.apply-discounts-automatically: Apply discounts the customer qualifies for automatically
medium | read the content | shop, restaurant, tour / contact

A discount or promotion the customer is entitled to is applied by itself in the cart or order summary and shown there by name with the amount saved, instead of depending on a code the customer must notice, copy and type. Customers routinely miss codes even when they are shown right beside the field, and finding out later that they paid too much breeds resentment.

Check: List every active promotion with a code. Fail if a promotion that applies to all customers, or that the site can match to the cart without asking, is only available by typing a code, or if an applied discount is not shown as its own named line with the amount in the order summary.

Sources: https://baymard.com/blog/payment-ux https://baymard.com/research-articles/10-sales-ux-best-practices

### checkout-inquiry.booking-calendar-links-to-details: Link the booking calendar to each tour's details
medium | measure on the page | tour / home, contact

When visitors can start from a calendar or booking window, for instance one on the home page that lists tours by day, each tour named there leads to its full description. People use the calendar to learn more as well as to book, and a dead end forces a long detour.

Check: In every calendar or booking window that names a tour outside that tour's own detail page, click the tour's name and its picture. Fail if neither opens the tour's details (the detail page or a description that unfolds in place).

Sources: https://baymard.com/research-articles/tours-and-experiences-launch https://baymard.com/research-articles/travel-site-ux-best-practices

### checkout-inquiry.change-or-cancel-after-submit: Let customers change or cancel right after ordering
medium | read the content | any / contact

A sent order cannot be untapped, so a short grace period makes it reversible: the confirmation page lets the customer edit or cancel for a limited time (for instance until processing starts), or at least says exactly how to do so. Without it, one accidental tap on the final button takes real effort to put right.

Check: Look at the confirmation or thank-you page, or the success state of the order or booking form. Fail if it has neither an edit or cancel action nor text that says how and until when the order or booking can be changed or cancelled.

Sources: https://baymard.com/research-articles/handling-accidental-taps-on-touch-devices

### checkout-inquiry.confirm-doubtful-delivery-address: Check the delivery address before the order is placed
medium | measure on the page | shop, restaurant / contact

A site that delivers goods checks the typed address before the order is final, against an address database where one exists and otherwise at least for parts that are missing or suspiciously short. When something looks off it asks in a way that cannot be missed, best in an overlay that shows what was typed next to any suggested correction and that the browser's back button closes, and the customer may keep their own version.

Check: Place a test order with a delivery address that is plainly incomplete (a two-letter street name, no building or door number). Fail if the order goes through with no request to check the address. If a request appears, fail when it is ordinary text that looks like the rest of the form (no overlay, no distinct colour or size).

Sources: https://baymard.com/research-articles/address-validator https://baymard.com/research-articles/mobile-ecommerce-checkout-forms https://baymard.com/research-articles/validations-vs-warnings https://baymard.com/research-articles/zip-code-auto-detection

### checkout-inquiry.delivery-date-not-speed: Say when the order arrives, not how long delivery takes
medium | measure on the page | shop, restaurant / contact

Each delivery option states the day, or a span of days, on which the order should arrive, shown next to its price at the point where the visitor picks the option. A bare duration in days or working days makes people count on a calendar and guess about cut-offs, weekends and holidays. The date has to be realistic, because people take it as a promise, and a span wider than about a week stops being useful.

Check: For every delivery option in the order flow read its visible text. Fail if it gives only a duration (a number of days, hours or working days) or only a method name, with no weekday or calendar date. Also fail if a stated date span is longer than 7 days.

Sources: https://baymard.com/blog/reduce-cart-abandonment https://baymard.com/blog/user-centered-design https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark https://baymard.com/research-articles/2021-telco-benchmark https://baymard.com/research-articles/current-state-of-checkout-ux https://baymard.com/research-articles/mass-merchant-best-practices https://baymard.com/research-articles/mobile-ecommerce-checkout-forms https://baymard.com/research-articles/office-depot-order-review-experience https://baymard.com/research-articles/shipping-speed-vs-delivery-date

### checkout-inquiry.feedback-after-main-button: Show at once that the main button was pressed
medium | measure on the page | any / contact

The moment a visitor presses continue, send or pay, the page shows that it is working and the button stops accepting clicks, so nobody wonders whether it went through or sends the same order twice. If the wait drags on, the message changes instead of leaving a frozen screen.

Check: With the network slowed down, press the main button of each step. Fail if no loading sign appears within 1 second, or if the button can be pressed again and a second click sends a second request.

Sources: https://baymard.com/blog/progress-indicator-ui-ux https://baymard.com/research-articles/people-still-double-click-online

### checkout-inquiry.finished-steps-show-summary: Show what was entered in each finished step
medium | measure on the page | any / contact

In a form whose steps open and close on one page, each finished step shrinks to a short summary of the visitor's entries and choices with an edit link, not to a bare heading. People want to look over everything before the final button and to correct a detail right there, without walking back through every step; reopening steps one by one costs time and invites mistakes, most of all on phones.

Check: At 390px and 1280px width fill in the first step of a multi-step form with test data and continue. Fail if the closed step shows only its heading and none of the entered values, or if there is no edit control on it. On the last step fail if the earlier entries cannot all be seen without reopening steps.

Sources: https://baymard.com/blog/audit-checkout-flow-hidden-friction https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/blog/conversion-audit https://baymard.com/research-articles/accordion-checkout-usability https://baymard.com/research-articles/current-state-of-checkout-ux

### checkout-inquiry.gift-recipient-address: Ask for the recipient's address once an order is a gift
medium | measure on the page | shop / contact

Once an order is marked as a gift, the delivery step is relabelled for the recipient (recipient's name, recipient's address), saved or detected addresses of the buyer are not filled in by default, and the billing address no longer defaults to the delivery address. Otherwise buyers mix up their own and the recipient's details and send the gift to themselves.

Check: Mark an order as a gift and continue to the delivery step. Fail if the heading and name or address labels do not mention the recipient, if the buyer's own address is pre-filled, or if a billing-same-as-delivery box is still ticked by default.

Sources: https://baymard.com/research-articles/gifting-flow

### checkout-inquiry.linear-steps: Keep multi-step forms a straight path forward
medium | measure on the page | any / contact

A form split into steps moves strictly forward: no side trip (creating an account, adding an address) drops the visitor back on a page they already passed, and no step is shown twice. Buttons that move forward point right and say where they lead, buttons that go back point left, and buttons that stay on the step carry no arrow. People picture the steps as pages in a row and get lost when the order breaks.

Check: Walk the flow from start to finish, including any optional side task offered on the way. Fail if any action returns the visitor to a step already completed (other than Back or an edit link), or if forward and back buttons carry arrows that point the wrong way.

Sources: https://baymard.com/research-articles/ux-illusion-of-space

### checkout-inquiry.mark-order-as-gift: Let customers mark an order as a gift
medium | judge | shop / detail, contact

A shop whose items make likely gifts lets the customer say an order or an item is a gift, at least with a personal message and a receipt without prices. The option and its cost are mentioned on the detail page, can be chosen in the cart, and can still be chosen later in the order form for those who skip the cart. Shoppers buying a gift look for this early and leave when they cannot find it.

Check: For a shop selling items people give as gifts, look at a detail page, the cart and the order form. Fail if no step offers a gift option (message, hidden prices or wrapping); also fail if the option exists but the detail page does not mention it, or it can only be set in the cart when the cart can be skipped.

Sources: https://baymard.com/research-articles/gifting-flow

### checkout-inquiry.more-than-one-payment-method: Offer more than one way to pay
medium | read the content | any / contact

A site that takes payment online offers at least one alternative next to cards, picked for what customers in its country really use. Some people insist on their preferred method and others need a fallback when their card is declined. The choice is shown as visible options (radio buttons or tabs, never a drop-down) with the most used method already selected, and the accepted methods can be seen before the payment step.

Check: If online payment is switched on, count the payment methods on the payment step; fail if there is only 1. Also fail if the method choice is a field of type select (drop-down), or if no list or logos of accepted methods appear on the cart or first step.

Sources: https://baymard.com/blog/audit-checkout-flow-hidden-friction https://baymard.com/blog/cart-abandonment-rate https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/blog/payment-ux https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/10-sales-ux-best-practices https://baymard.com/research-articles/payment-method-selection

### checkout-inquiry.no-offers-inside-the-flow: Keep offers and sign-ups out of the order form
medium | measure on the page | any / contact

Between starting and finishing an order or booking nothing competes for attention: no pop-ups, newsletter prompts, related-item blocks, surveys or promotions that demand a decision. These belong on the confirmation page, where they cannot cost the sale and there is room to explain them; anything that stays in the flow is small and passive. A shop checkout also drops the full site menu and keeps one clear way back to the shop.

Check: Go through the flow at 390px and 1280px width. Fail if an overlay or pop-up opens without the visitor asking for it, or if a newsletter, survey, promotion or related-items block sits between the first field and the final button. Count them.

Sources: https://baymard.com/blog/audit-checkout-flow-hidden-friction https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/blog/dark-deceptive-patterns-ecommerce-ux https://baymard.com/blog/payment-ux https://baymard.com/blog/reduce-cart-abandonment https://baymard.com/research-articles/cart-abandonment https://baymard.com/research-articles/office-depot-order-review-experience https://baymard.com/research-articles/order-confirmation-page

### checkout-inquiry.one-choice-for-unavailable-items: Let customers set one rule for items that run out
medium | measure on the page | shop, restaurant / contact

If an ordered item may turn out to be unavailable when the order is put together, the cart offers, openly and at its top, one choice that covers the whole order (replace with something similar, contact me, or leave it out). Choices per item stay possible but are never demanded one by one. A question about a single item is asked only when that item is actually low or gone, or the customer is contacted once the problem really occurs.

Check: In the cart of a shop or restaurant that asks about replacements, look for a single control that sets the replacement preference for every item. Fail when the choice must be made item by item, or when the order-wide control appears only after one item has been changed or only at the very end of checkout.

Sources: https://baymard.com/research-articles/grocery-substitutions

### checkout-inquiry.order-summary-at-payment: Keep the order summary in reach while paying
medium | measure on the page | shop, service, tour, restaurant / contact

While the visitor enters payment details, a summary of what they are buying and the full total is on the same screen, or one tap away in a collapsed panel on phones. People check the order once more before committing, and having to leave the payment step to do so makes them hesitate.

Check: On the step that contains the payment fields, at 1280px and at 390px width, look for the list of ordered items with the total. Fail if neither the summary nor a control that opens it in place is present on that step.

Sources: https://baymard.com/blog/payment-ux

### checkout-inquiry.pay-button-names-next-step: Make each main button say what happens next
medium | measure on the page | any / contact

Every main button in an order flow names what a click really does: the step that follows instead of a bare word like “Continue”, and on the last step that the order will be placed, with that final button the most prominent thing on the screen. When the chosen payment method first sends the visitor to another company's site, the button text changes to name that destination; a note beside the button does not replace this. Nobody is sent to an outside payment site without having picked it.

Check: Read the main button text on every step; fail if it is generic (only “Continue”, “Next” or “Submit”) or if the last button does not say that the order or request is placed. Then select, one by one, each payment method that leaves the site; fail if the button text stays identical to the text for card payment or does not name the provider.

Sources: https://baymard.com/blog/audit-checkout-flow-hidden-friction https://baymard.com/blog/button-design https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/blog/payment-ux https://baymard.com/research-articles/10-sales-ux-best-practices https://baymard.com/research-articles/checkout-2024-launch https://baymard.com/research-articles/payment-method-selection

### checkout-inquiry.payment-conditions-early: State payment limits and instalment terms early, in plain words
medium | judge | shop, service, tour / contact

If a payment method is unavailable for some orders, or paying in instalments carries conditions, the visitor learns this before the final review step. Instalment offers summarise the schedule, any interest or fees and whether a credit check is made in a few plain sentences, not dense legal text at the moment of paying.

Check: Walk the order flow with each payment option. Fail if a restriction on a payment method or an instalment condition first appears on the review or last step, or if instalment terms are given only as long legal text without a plain summary of schedule, fees and credit check.

Sources: https://baymard.com/blog/payment-ux

### checkout-inquiry.pickup-and-delivery-instructions: Tell customers what happens after they order
medium | judge | restaurant / contact

Before the order is placed, the checkout says how the handover works: where to collect the order or where to park, how and how often the customer will be contacted, and how to follow the order's progress. Customers left guessing about this hesitate at the final step.

Check: Read the checkout page for each way of getting the order that is offered. Fail if a pickup option does not say where the order is handed over, or if a delivery option does not say how the customer will be contacted or can follow the order.

Sources: https://baymard.com/research-articles/food-delivery-takeout-launch

### checkout-inquiry.pickup-and-delivery-together: Offer pickup and delivery together in the order form
medium | read the content | shop, restaurant / contact

If a business offers more than one way to get an order (delivery, local delivery, picking it up), all of them can be chosen at the step of the order form where the visitor decides, each with its cost and the time it will be ready or arrive. People change their mind about this late, often to avoid a delivery charge, and should not have to go back to the cart or the item page. The pickup place can be changed, and choosing pickup spares the visitor the delivery address.

Check: If the site mentions pickup or local delivery anywhere (item pages, text sections, settings), read the options of the delivery-method field in the order form. Fail if a mentioned method is missing there, if any option lacks a cost or a ready or arrival time, or if delivery address fields stay required when pickup is selected.

Sources: https://baymard.com/blog/user-centered-design https://baymard.com/blog/ux-design-examples https://baymard.com/research-articles/checkout-2024-launch https://baymard.com/research-articles/current-state-of-checkout-ux https://baymard.com/research-articles/mobile-ecommerce-checkout-forms https://baymard.com/research-articles/store-pickup-as-shipping-option

### checkout-inquiry.quantity-plus-minus-buttons: Change quantity with plus and minus buttons
medium | measure on the page | shop, restaurant, tour / contact

Quantity in a cart or order form is changed with a minus and a plus button around the number (the number itself may also be typed), and every change takes effect at once in the line price and the order total, with no update button and no need to click elsewhere first. Minus at one removes the item and offers an undo; on phones the buttons are large and well apart. Drop-downs and lone text boxes lead to wrong amounts being ordered.

Check: At 390px width find each quantity control in the cart or order form. Fail if it is a drop-down or a text input without plus and minus buttons, if a separate update or save control exists, or if pressing plus does not change the order total within 1 second with no other action.

Sources: https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/research-articles/auto-update-users-quantity-changes https://baymard.com/research-articles/checkout-2024-launch https://baymard.com/research-articles/current-state-of-checkout-ux

### checkout-inquiry.review-edit-in-place: Let customers fix details on the review step itself
medium | measure on the page | shop, tour, service, restaurant / contact

Each block on the review step (items, delivery address, delivery method, contact details, payment, billing address) has its own edit link placed right beside it. Simple values are changed in place and larger ones in an overlay, so the customer never has to walk back through earlier steps; where going back is unavoidable, a button returns them straight to the review.

Check: On the review step, count the information blocks and their edit links, then click the edit link of the delivery address. Fail if a block has no edit link next to it, if one link serves several blocks, or if editing sends the visitor back to an earlier step with no direct way to return to the review.

Sources: https://baymard.com/research-articles/office-depot-order-review-experience

### checkout-inquiry.show-effect-of-choice-nearby: Show the effect of a choice at once, beside it
medium | measure on the page | any / contact

When a choice in an order or booking form changes something else (a delivery method changes the total, a quantity changes the price, a “yes” brings extra options, a code lowers the amount), the result appears straight away, without the whole page loading again, close to the control that caused it, and the changed figure is highlighted for a few seconds. A change that lands far from the control or only on the next step goes unnoticed, or makes the feature look broken.

Check: In each order or booking form change every control that affects a price, a total or the set of visible options (delivery method, quantity, number of people, extras, yes / no switches, discount code). Fail if the page reloads in full, if the value that changes lies outside the visible screen area at that moment (test at 1280×720 and 390×844), or if the result only shows on the next step.

Sources: https://baymard.com/blog/button-design https://baymard.com/research-articles/apply-changes-instantly-and-close-by https://baymard.com/research-articles/checkout-usability-apply-buttons

### checkout-inquiry.step-indicator-matches-flow: Show the real steps and make earlier ones clickable
medium | measure on the page | any / contact

A form split over several steps shows a step indicator that names every step the visitor will really pass, the confirmation included, with none merged, hidden or added along the way. The current step is marked by more than colour, finished steps are links back to themselves, and later steps cannot be jumped to. A one-step form needs no indicator.

Check: Count the screens of the flow and the labels in its step indicator; fail if a flow of 2 or more steps has no indicator or the counts differ. After completing step 1, fail if its label is not a working link back to step 1, or if a later step's label can be clicked to skip ahead. Fail if a one-step form shows an indicator.

Sources: https://baymard.com/blog/audit-checkout-flow-hidden-friction https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/progress-indicator-ui-ux https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/research-articles/office-depot-order-review-experience

### checkout-inquiry.ticket-types-and-extras-explained: Explain each ticket type and what its price covers
medium | judge | tour / detail, contact

Where a tour or a room has several ticket types, rates or priced options, each one says who it is for (for example the age range of a child ticket) and what an extra charge buys, such as an added amenity or freer cancellation. If the price changes with the date or time, that is shown where the date is picked.

Check: Open the booking section. For each ticket type, rate and paid option, check that its label or help text states who qualifies or what is added. Fail if any of them is only a bare name with a price, or if prices differ by date without this being visible in the date picker.

Sources: https://baymard.com/research-articles/new-research-travel-accommodations https://baymard.com/research-articles/tours-and-experiences-launch

### account.dashboard-icons-with-labels: Give every account feature an icon plus its name
low | measure on the page | shop, service / any

When the account overview lists more than a few features, each one gets a fitting icon (a card for payments, a pin for addresses) next to its text name, so customers can scan for the picture and confirm with the words. Every feature gets one; a mix of icon tiles and plain text links makes the plain ones get overlooked.

Check: On the account overview page, count links to account features. If there are more than 6, fail when none has an icon, or when only some of them do. Also fail if any icon has no visible text name next to it.

Sources: https://baymard.com/research-articles/use-icons-in-the-account-dashboard

### account.loyalty-points-clear: Show loyalty points, their value and their history
low | measure on the page | shop, restaurant, service / any

Where a site runs a points or rewards programme, the main account page shows the current balance, what the points are worth, how to earn more and which rewards are available, and a history lists the points earned and spent order by order. Members want to be sure each purchase counted; a total without its history leaves them doubting it. A clear, immediate benefit such as free delivery for members helps people decide to join.

Check: Sign in as a programme member and open the account's main page. Fail if the points balance is not shown there, if nothing says what points are worth or how to earn them, or if no list connects individual orders to the points they earned or used.

Sources: https://baymard.com/research-articles/ecommerce-quantitative-ux-insights-2026 https://baymard.com/research-articles/loyalty-program-ux-launch

### account.newsletter-frequency-choice: Say how often you email and let people choose
low | read the content | any / any

A newsletter sign-up tells people how often emails will come and, where the business can manage it, lets them pick a rhythm such as weekly or monthly; the unsubscribe page offers fewer emails as an alternative to none. Given an all-or-nothing choice and no idea of the volume, many who would have liked the occasional email say no or leave the list.

Check: For every newsletter sign-up section and email-preferences page, fail if its text states no sending frequency and it has no frequency option. Fail if the unsubscribe or preferences page offers only on and off.

Sources: https://baymard.com/research-articles/ecommerce-quantitative-ux-insights-2026 https://baymard.com/research-articles/new-research-accounts-self-service https://baymard.com/research-articles/newsletter-frequency

### account.optional-extra-sign-in-security: Offer optional two-step sign-in in the account settings
low | judge | shop, service / any

Where accounts hold saved payment details or personal records, the security settings let customers switch on extra protection themselves, such as a one-time code by text or e-mail, a passkey, or a list of signed-in devices. It stays optional, so careful customers feel safer and everyone else is not slowed down at sign-in or checkout.

Check: Look at the account's security or sign-in settings page. Fail if the account can store cards or personal records and there is no way to turn on a second sign-in step or passkey; also fail if such a step is forced on every customer before checkout.

Sources: https://baymard.com/research-articles/accounts-and-self-service-ux-research-2026

### account.save-button-for-account-changes: Give account settings one clear Save button
low | measure on the page | shop / any

On pages where customers edit, add or delete account data (addresses, email preferences), changes take effect only once the customer presses a save button placed below the last field or kept in view, which stays inactive until something has changed. The small extra step protects against changes people would regret.

Check: Open each account editing page. Fail if edits are saved instantly with no save button, if the save button is neither at the bottom nor pinned in view, or if it is active before anything has changed.

Sources: https://baymard.com/blog/ecommerce-ux-best-practices

### checkout-inquiry.cart-suggestions-relevant-only: Suggest only items that clearly go with the cart
low | judge | shop, restaurant / contact

Suggestions in the cart or right after adding an item are limited to things that clearly complement what is being bought: parts or accessories it needs, then items of the same theme or collection, never rival alternatives that pull the buyer back into choosing. Their number varies with how many truly fit (one good match beats five weak ones), the group is labelled with why the items are shown, and offers such as financing or a free-delivery threshold appear only when they make sense for the order's size. One odd suggestion makes people ignore all of them.

Check: Add a typical item to the cart and look at the suggestions shown in the cart and any added-to-cart panel. Fail if any suggested item has no obvious link to the cart contents, if the group mainly shows alternatives to the item, if it carries no label saying why, or if a promotion is plainly out of proportion to the order.

Sources: https://baymard.com/research-articles/product-recommendations-cart

### checkout-inquiry.confirmation-next-steps: Give useful next-step details on the confirmation page
low | judge | any / contact

The confirmation page does more than repeat the order: it adds information that helps with what was just bought, such as the itinerary for a tour, delivery progress and a contact for a food order, or a short how-to for a product. Content like this makes customers surer of their choice and leads to fewer cancellations.

Check: Open the confirmation page for a typical order. Fail if, apart from the thank-you and the order summary, it holds nothing that helps the customer prepare for or use what they ordered (itinerary, delivery progress, a usage guide, a contact for questions).

Sources: https://baymard.com/research-articles/order-confirmation-page

### checkout-inquiry.pick-delivery-day: Let customers choose their delivery day
low | read the content | shop / contact

Where an order is brought to the customer's door, above all bulky items that need someone at home to receive them, the order form lets the customer pick the day, and if possible a time window, from the dates the business can actually serve. Being able to plan around their own schedule removes a real worry from the purchase.

Check: For a shop that delivers, read the order form fields. Fail when delivery is offered but no field lets the customer choose a date or a time window for it.

Sources: https://baymard.com/research-articles/furniture-and-home-decor-ux-research

### checkout-inquiry.pickup-point-on-map: Let customers pick a pickup place on the map
low | measure on the page | shop, restaurant / contact

Where an order form shows pickup locations on a map, a location can be chosen by tapping it on the map itself, not only from the list beside or below it. Finding a place on the map and then hunting for the same place in a list is a needless detour.

Check: In an order form that offers two or more pickup locations together with a map, click a location marker. Fail if clicking the marker does not select that location (or offer a clear select button in its popup).

Sources: https://baymard.com/research-articles/checkout-2024-launch
