# Forms and error messages: 36 rules

Read the contents list, then only the entries that fit the task: search this file for `### <id>`.

## Contents

- errors.error-page-offers-way-forward (high): When something breaks, offer another way to finish
- errors.keep-entries-after-error (high): Keep everything the visitor typed when an error appears
- errors.say-exactly-what-is-wrong (high): Make each error message say exactly what is wrong
- errors.warn-instead-of-block (high): Warn about unlikely input instead of blocking it
- forms.accept-any-number-format (high): Accept phone numbers however the visitor types them
- forms.explain-phone-field (high): Say why you need the phone number
- forms.few-visible-fields (high): Keep the number of visible fields small
- forms.keep-typed-data-on-return (high): Keep what visitors typed when they leave a form and return
- forms.label-stays-visible (high): Give every field a label that stays visible
- errors.card-number-checked-live (medium): Catch card number typos before the order is sent
- errors.check-field-on-leaving (medium): Check each field as soon as the visitor leaves it
- errors.clear-error-once-fixed (medium): Remove the error the moment the entry is corrected
- errors.no-error-before-typing-ends (medium): Show no error before the visitor has finished typing
- errors.take-visitor-to-error (medium): Bring the visitor straight to the field that failed
- forms.address-from-postcode (medium): Fill in city and region from the postcode
- forms.avoid-captcha (medium): Avoid picture puzzles on forms
- forms.card-expiry-like-card (medium): Ask for the card expiry date as the card shows it
- forms.card-number-auto-format (medium): Let the card number field take and add spaces
- forms.dropdown-only-for-mid-size-lists (medium): Use a drop-down only for about 5 to 10 choices
- forms.example-fits-phone-keyboard (medium): Show input examples people can actually type on a phone
- forms.field-width-matches-input (medium): Size each field to what goes into it
- forms.hint-for-unclear-fields (medium): Add a short hint to fields that are not obvious
- forms.labels-above-fields (medium): Put each field's label above the field
- forms.main-button-stands-out (medium): Make the main button look unlike every other button
- forms.mark-required-and-optional (medium): Label every field as required or optional
- forms.native-dropdown-behaviour (medium): Use the browser's own drop-down, not a hand-built one
- forms.no-fields-in-tabs-or-panels (medium): Do not spread form fields over tabs or folding panels
- forms.no-separate-apply-button (medium): Do not make visitors press “Apply” inside a form
- forms.no-unneeded-personal-details (medium): Do not require private details you can do without
- forms.one-field-per-value (medium): Ask for a name or a phone number in one field
- forms.questionnaire-shows-length-and-answer-type (medium): Tell people how long a questionnaire is and how to answer
- forms.single-column (medium): Lay the form out in one column
- forms.card-fields-in-card-order (low): Order card fields the way the card reads
- forms.card-type-auto-detect (low): Recognise the card type from the number
- forms.hide-rarely-used-fields (low): Tuck rarely needed optional fields behind a link
- forms.security-code-hint (low): Show where to find the card's security code

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. A check describes the whole test: on a live site run the read-only part and report the rest as not tested.

### errors.error-page-offers-way-forward: When something breaks, offer another way to finish
high | measure on the page | any / any

An error page, a failed submission or a maintenance notice never leaves the visitor with nothing to do. It says plainly what happened, offers an alternative such as a phone number or another contact route (possibly with a small incentive to come back later), and keeps what was typed so the visitor can resume instead of starting again.

Check: Request a non-existent URL and fail if the page lacks the site menu or any contact detail. Fill in the form, make the submit request fail (network error or a 500 response) and fail if no message appears, if the message offers no alternative contact (phone, email, chat), or if any typed value is cleared.

Sources: https://baymard.com/research-articles/bugs-and-user-experience https://baymard.com/research-articles/cart-abandonment https://baymard.com/research-articles/ecommerce-layout-bugs

### errors.keep-entries-after-error: Keep everything the visitor typed when an error appears
high | measure on the page | any / contact

When a form comes back with an error, every entry and selection the visitor made is still in place, so only the faulty field needs attention. A form that empties itself on a failed send makes people do the same work twice.

Check: Fill in every field of each form, make exactly one field invalid, and send. Fail if any other field, selection or checkbox comes back empty or reset. As our own allowance, password fields may be cleared.

Sources: https://baymard.com/blog/audit-checkout-flow-hidden-friction https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/payment-ux https://baymard.com/research-articles/checkout-2024-launch https://baymard.com/research-articles/credit-card-field-auto-format-spaces https://baymard.com/research-articles/credit-card-form-ux-llbean https://baymard.com/research-articles/inline-form-validation https://baymard.com/research-articles/preserve-card-details-on-error

### errors.say-exactly-what-is-wrong: Make each error message say exactly what is wrong
high | measure on the page | any / contact

An error message names the actual fault in what the visitor typed and how to put it right (the @ sign is missing, there are too few digits, a character is not accepted) instead of one catch-all line for every case; the form already knows which check failed. Sign-in and password-reset fields may stay vague when the site has no protection against guessing.

Check: For each checked field (e-mail, phone, any field with format rules; skip sign-in and password-reset forms) submit several different wrong values, for e-mail: no @ sign, no domain ending, a forbidden character. Fail if the field answers all of them with the same message, or if the message only says the value is wrong or not valid without naming the cause.

Sources: https://baymard.com/blog/benefits-ux-audit-ecommerce https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/payment-ux https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/research-articles/adaptive-validation-error-messages https://baymard.com/research-articles/credit-card-field-auto-format-spaces https://baymard.com/research-articles/mobile-ecommerce-checkout-forms

### errors.warn-instead-of-block: Warn about unlikely input instead of blocking it
high | measure on the page | any / contact

The form refuses to send only for faults it can test without ever turning away a real value (an empty required field, letters where a number is needed, a date outside the allowed range), and open text such as an e-mail address gets just the most basic check. Anything that merely looks unlikely, such as a plus sign in the address or a very short street name, brings up a polite request to look again, and the visitor can still send the form.

Check: Fill each form with a real but unusual e-mail address that contains a plus sign and an underscore, then send it. Fail if the form refuses to send because of that address. Pass if it sends, with or without a double-check notice.

Sources: https://baymard.com/blog/credit-card-patterns https://baymard.com/blog/form-design https://baymard.com/research-articles/mobile-ecommerce-checkout-forms https://baymard.com/research-articles/validations-vs-warnings https://baymard.com/research-articles/zip-code-auto-detection

### forms.accept-any-number-format: Accept phone numbers however the visitor types them
high | measure on the page | any / contact

Fields for phone numbers, dates and other strings of digits take whatever spaces, dashes, brackets or leading plus sign the visitor types, and the site tidies the value up afterwards; people overlook format examples and write numbers their own way. A field that formats the number by itself while typing is used only where the local pattern has been verified, since a pattern made for one country's numbers locks out everyone else.

Check: Type the same phone number into each phone field in several styles: digits only, with spaces, with dashes, with brackets, and with a leading + and country code. Fail if any style is rejected on leaving the field or on sending. If the field formats the number automatically, also fail when a number longer or shorter than its pattern cannot be entered.

Sources: https://baymard.com/blog/input-fields https://baymard.com/research-articles/input-masking-form-field https://baymard.com/research-articles/mobile-ecommerce-checkout-forms https://baymard.com/research-articles/mobile-forms-avoid-inline-labels

### forms.explain-phone-field: Say why you need the phone number
high | read the content | any / contact

A required phone field has a short reason right beside it that tells what the number will be used for, for example only to reach the visitor about this order or delivery; plain text at the field works best, a tooltip is second best. Where there is no real need, the field is optional and marked as such, or it is left out.

Check: For every form field of type phone with required = true, fail if its helpText is empty. Pass when the field is optional or absent.

Sources: https://baymard.com/blog/form-design https://baymard.com/blog/input-fields https://baymard.com/research-articles/checkout-experience-seemingly-unnecessary-information https://baymard.com/research-articles/explain-phone-number-field https://baymard.com/research-articles/mobile-ecommerce-checkout-forms

### forms.few-visible-fields: Keep the number of visible fields small
high | read the content | any / contact

A form shows only the fields most visitors have to fill in, because once about 10 to 15 fields are in view at the same time people feel daunted: fields that do not matter for this request are dropped, split inputs merged, rarely needed ones hidden and known values filled in ahead. If the form is still long after that it is divided into steps or collapsible parts, since the number of fields weighs more than the number of steps.

Check: Count the fields shown by default in each form section or step (leave out fields behind a reveal link and fields of later steps). Fail at 10 or more.

Sources: https://baymard.com/blog/audit-checkout-flow-hidden-friction https://baymard.com/blog/cart-abandonment-rate https://baymard.com/blog/checkout-flow-ux-optimization https://baymard.com/blog/conversion-audit https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/form-design https://baymard.com/blog/input-fields https://baymard.com/blog/reduce-cart-abandonment https://baymard.com/blog/ux-design-principles https://baymard.com/blog/ux-statistics https://baymard.com/research-articles/checkout-flow-average-form-fields https://baymard.com/research-articles/checkout-optimization-from-16-fields-to-8 https://baymard.com/research-articles/current-state-of-checkout-ux https://baymard.com/research-articles/ecommerce-checkout-usability-report-and-benchmark https://baymard.com/research-articles/mobile-ecommerce-checkout-forms https://baymard.com/research-articles/new-research-accounts-self-service https://baymard.com/research-articles/one-page-checkout https://baymard.com/research-articles/required-optional-form-fields

### forms.keep-typed-data-on-return: Keep what visitors typed when they leave a form and return
high | measure on the page | any / contact

Phone users get interrupted by calls and messages and often leave a page through a stray tap. A form still holds every entered value when the visitor comes back: after an accidental tap on the logo or a link, after Back and Forward, and after a reload.

Check: At 390px width, type a value into every text field of the form, click a link that leaves the page (for example the logo), then call history.back(); separately, reload the page. Fail if any typed value (other than passwords and card details) is empty in either case.

Sources: https://baymard.com/research-articles/back-button-expectations https://baymard.com/research-articles/handling-accidental-taps-on-touch-devices https://baymard.com/research-articles/mobile-commerce-design

### forms.label-stays-visible: Give every field a label that stays visible
high | measure on the page | any / contact, list

Every field in a form of three or more fields, every drop-down, and every field with format rules has its own label outside the field that stays on screen while the visitor types. Grey text inside the field vanishes on typing, so it may hold an example or a short hint but never the field's name, and a drop-down's name is not written as its first option.

Check: For each form with 3 or more fields, and for every drop-down or field with a format requirement whatever the form size, type one character into the field (or pick an option) and look for the field's name outside the input. Fail if the name is no longer visible, or if a drop-down's only name is its first option. A field whose label is empty in the site description fails without rendering.

Sources: https://baymard.com/blog/form-design https://baymard.com/blog/website-usability https://baymard.com/research-articles/false-simplicity https://baymard.com/research-articles/mobile-checkout https://baymard.com/research-articles/mobile-ecommerce-checkout-forms https://baymard.com/research-articles/mobile-forms-avoid-inline-labels

### errors.card-number-checked-live: Catch card number typos before the order is sent
medium | measure on the page | shop, service, tour / contact

The card number is checked in the browser with the standard checksum as soon as it is complete, so a mistyped digit is flagged at the field right away rather than as a vague payment failure after submitting, or in an email after the order seems placed. For the few card types that do not follow the checksum, a failed check shows a warning the visitor can override instead of a block.

Check: Type a 16-digit number that fails the checksum (for example 4111 1111 1111 1112) into the card number field and move to the next field. Fail if no message appears at the field before the main button is pressed.

Sources: https://baymard.com/blog/credit-card-patterns https://baymard.com/blog/payment-ux https://baymard.com/research-articles/credit-card-form-ux-llbean https://baymard.com/research-articles/preserve-card-details-on-error

### errors.check-field-on-leaving: Check each field as soon as the visitor leaves it
medium | measure on the page | any / contact

The form checks an entry when the visitor moves on from that field and shows any problem right there, instead of holding every error back until the send button is pressed; a field that passes can show a quiet tick. A slip is quickest to fix while the entry is still fresh in mind, and the check on sending stays in place as a backstop.

Check: In each form type an e-mail address without the @ sign into the e-mail field (or letters into a phone field) and move focus to the next field. Fail if no error text appears next to that field before the send button is pressed.

Sources: https://baymard.com/blog/input-fields https://baymard.com/research-articles/inline-form-validation https://baymard.com/research-articles/preserve-card-details-on-error

### errors.clear-error-once-fixed: Remove the error the moment the entry is corrected
medium | measure on the page | any / contact

Once a field shows an error it is re-checked on every keystroke, and the message goes away the instant the entry becomes valid rather than only after the visitor leaves the field; fields that depend on each other, such as a repeated e-mail or password, update together. A message that lingers makes a corrected entry still look wrong.

Check: Trigger an error on a field (for example an e-mail without @, then leave the field), go back into the field and complete a valid value without leaving it. Fail if the error message is still shown while focus remains in the field.

Sources: https://baymard.com/research-articles/inline-form-validation

### errors.no-error-before-typing-ends: Show no error before the visitor has finished typing
medium | measure on the page | any / contact

A field with no error yet is not flagged when the visitor merely clicks into it or is still part-way through an entry. The check waits until they leave the field, or, for entries of a fixed length such as a phone number, until that length has been reached.

Check: Focus each empty field without typing; then, staying in the field, type only the first two characters of a valid e-mail address or phone number. Fail if an error message or error colouring appears in either case.

Sources: https://baymard.com/research-articles/inline-form-validation

### errors.take-visitor-to-error: Bring the visitor straight to the field that failed
medium | measure on the page | any / contact

When a sent form comes back with a problem, the page moves the visitor to the faulty field (scrolling it into view and placing the cursor there), and when several fields fail it lists them together at the top with links to each. An error message that sits out of view leaves people pressing the button again and again.

Check: At 390px width, fill a long form so that one field far down and one near the top are invalid, then press the main button. Fail if the first faulty field is not scrolled into view and focused, or if with two or more errors there is no list of the problems.

Sources: https://baymard.com/blog/payment-ux https://baymard.com/research-articles/preserve-card-details-on-error

### forms.address-from-postcode: Fill in city and region from the postcode
medium | measure on the page | shop, restaurant / contact

Where customers in the site's main market know their postcode, the address form fills the city and region from it, best of all through a full address lookup. The filled fields sit below the postcode, appear the moment the last digit is typed (not only after leaving the field), and stay editable in case the lookup is wrong. A postcode the visitor already gave, for instance to check delivery, is pre-filled with a way to change it, and the country is pre-selected from the visitor's location.

Check: In the delivery address form, type a valid postcode of the site's main market and stop typing without leaving the field. Fail if the city and region stay empty, if they fill only after leaving the field, if they appear above the postcode field, or if the filled values cannot be edited.

Sources: https://baymard.com/research-articles/mobile-checkout https://baymard.com/research-articles/zip-code-auto-detection

### forms.avoid-captcha: Avoid picture puzzles on forms
medium | measure on the page | any / contact

Forms do without a distorted-text test for telling people from robots, because many visitors misread or mistype it, people with weak eyesight cannot read it, and some leave without knowing what it is for. Spam is handled on the site's side instead. If such a test cannot be avoided it is large, uses real words, offers a new picture, says it is there to stop spam, is asked at most once per visit, and a wrong answer resets only the test, never the other fields.

Check: Look for a distorted-text or picture test on each form. Fail if one is shown by default; if one is present, also fail when a wrong answer clears other fields or when there is no way to get a new picture.

Sources: https://baymard.com/research-articles/captcha-conversion-rate

### forms.card-expiry-like-card: Ask for the card expiry date as the card shows it
medium | measure on the page | shop, service, tour / contact

The expiry date is asked for in the form it is printed on the card: a two-digit month and a two-digit year, month first, either as two short fields on one line with a slash between them or as one field that inserts the slash. Typing is allowed; if a list is used, each month starts with its number (a name may follow it). Month names alone, four-digit years or a year-first order make visitors translate what they read and lead to slips.

Check: Inspect the expiry date input(s) of the payment form. Fail if month options show names without the month number first, if the year is asked or shown with four digits, or if the year comes before the month.

Sources: https://baymard.com/blog/payment-ux https://baymard.com/research-articles/credit-card-field-auto-format-spaces https://baymard.com/research-articles/how-to-format-expiration-date-fields

### forms.card-number-auto-format: Let the card number field take and add spaces
medium | measure on the page | shop, service, tour / contact

The card number field accepts spaces typed by the visitor and, while they type, groups the digits with spaces the way the number is printed on their card type (four groups of four for most cards, a different grouping for some 15- and 19-digit cards), so a wrong digit is easy to spot. It never rejects or strips spaces and never caps the length at 16, because some valid cards are shorter or longer.

Check: Type a valid 16-digit test number with spaces into the card number field: fail if the spaces are refused, trigger an error, or cut the number short, or if the field has a maxlength of 16 or less. Type it without spaces: fail if the shown value stays one unbroken string of digits instead of groups (4-4-4-4 for most cards).

Sources: https://baymard.com/blog/credit-card-patterns https://baymard.com/blog/payment-ux https://baymard.com/research-articles/credit-card-field-auto-format-spaces https://baymard.com/research-articles/credit-card-form-ux-llbean

### forms.dropdown-only-for-mid-size-lists: Use a drop-down only for about 5 to 10 choices
medium | read the content | any / contact

A drop-down suits a middling number of choices, roughly 5 to 10: four or fewer are shown openly as radio buttons so nobody has to open a list just to see them, and with many more than ten the visitor types instead, into a plain text field or a type-ahead field when the answer must match a list such as countries. A single remaining choice is pre-selected or shown as plain text, and a long list may stay a drop-down when visitors cannot know the choices beforehand.

Check: For every field of type select count its options. Fail if there are fewer than 5 (use radio buttons) or more than 10 where visitors could type the answer themselves (use a text or type-ahead field). Also fail if a select or radio group holds exactly one option that is not pre-selected.

Sources: https://baymard.com/research-articles/custom-dropdowns-cause-issues https://baymard.com/research-articles/drop-down-usability https://baymard.com/research-articles/mobile-ecommerce-checkout-forms

### forms.example-fits-phone-keyboard: Show input examples people can actually type on a phone
medium | measure on the page | any / contact

A format example next to a field uses only characters that the keyboard shown for that field offers. An example with brackets and dashes beside a field that brings up the number pad cannot be followed, which frustrates exactly the visitors who try to avoid mistakes. Hand-built placeholders and labels are also checked against browser autofill, so a value the browser fills in stays readable.

Check: For each input with type="tel" or inputmode numeric, decimal or tel, read its placeholder and help text; fail if the example contains characters that keyboard cannot produce (letters, brackets, dashes or spaces for a digits-only pad). Then set a value the way browser autofill does and fail if a placeholder or floating label still overlaps the value.

Sources: https://baymard.com/research-articles/bugs-and-user-experience https://baymard.com/research-articles/ecommerce-layout-bugs

### forms.field-width-matches-input: Size each field to what goes into it
medium | measure on the page | any / contact

The width of a field hints at its content: a field with a known short entry (a year, a postcode, a security code, a number of people) is just wide enough for it, while name, e-mail and similar fields share one generous default width. A box far too long or too short for its content makes people wonder whether they have misread the label.

Check: At 1280px width estimate how many characters fit in each text input (width divided by the average character width of its font). Fail if a field whose entry is at most 6 characters (year, postcode, security code, quantity) is as wide as the name and e-mail fields, or if a name or e-mail field fits fewer than about 25 characters.

Sources: https://baymard.com/research-articles/form-field-usability-matching-user-expectations https://baymard.com/research-articles/how-to-format-expiration-date-fields

### forms.hint-for-unclear-fields: Add a short hint to fields that are not obvious
medium | judge | any / contact

A field that is not self-explanatory, or that people fill in rarely, carries a short permanent hint beside it (what to enter, an example, or what will happen with the entry), and its label can be a few telling words instead of one bare noun. The hint stays in the open next to the field, while a small link that opens a longer explanation suits details most visitors already know; simple everyday fields need no hint.

Check: For each form field ask whether a first-time visitor would know exactly what to type, and in what form, without guessing (typical trouble: a reference number, a second address line, a pick-up point, a field with a technical or one-word label). Fail if such a field has no helpText, no example and no descriptive label.

Sources: https://baymard.com/blog/form-design https://baymard.com/blog/input-fields https://baymard.com/research-articles/inline-help https://baymard.com/research-articles/insurance-ux-research-launch https://baymard.com/research-articles/mobile-checkout https://baymard.com/research-articles/mobile-ecommerce-checkout-forms

### forms.labels-above-fields: Put each field's label above the field
medium | measure on the page | any / contact

On phones each form field has its label above it and the field itself runs the full width of the form, so a long entry such as an e-mail address or a full name stays readable while typing and when fixing a mistake. A label to the left of the field eats the width the entry needs; only a form with a single field can afford it.

Check: At 390px width, for every form with 2 or more fields compare the boxes of each label and its input. Fail if a label sits on the same line as its input (the label's bottom edge is not above the input's top edge) instead of above it.

Sources: https://baymard.com/blog/form-design https://baymard.com/blog/input-fields https://baymard.com/blog/user-centered-design https://baymard.com/research-articles/mobile-checkout https://baymard.com/research-articles/mobile-ecommerce-checkout-forms https://baymard.com/research-articles/mobile-form-usability-label-position

### forms.main-button-stands-out: Make the main button look unlike every other button
medium | measure on the page | any / any

A page or form has one main action, and its button gets its own colour and style, the most prominent spot and some distance from any secondary buttons; that style stays the same across the site and is not reused for lesser actions. Many visitors do not read button text and go by colour and position alone.

Check: On each page with a form or an order / booking action, collect all buttons and compare computed background colour, border and size. Fail if a secondary button (cancel, back, clear, save for later, apply a code) is styled the same as the main action, if two or more different actions share the main style, or if the main button's style differs from page to page.

Sources: https://baymard.com/blog/button-design https://baymard.com/blog/ecommerce-ux-best-practices https://baymard.com/research-articles/conversion-design https://baymard.com/research-articles/just-copy-amazon-fallacy

### forms.mark-required-and-optional: Label every field as required or optional
medium | measure on the page | any / contact

In longer forms such as an order, booking or checkout form, each field shows on itself whether it must be filled in: required fields carry an asterisk or the word, optional fields carry the word next to their label. One sentence at the top of the form gets overlooked and marking only one kind leaves visitors guessing, so that unsure people fill in fields they would rather skip; only very short contact or sign-up forms can do without.

Check: For each form with 5 or more visible fields (our own cut-off for a long form), look beside each field's label: a required field needs an asterisk or a word meaning required, an optional field needs a word meaning optional next to the label, not as text inside the field. Fail if either kind is left unmarked, or if the only indication is a single sentence above the form.

Sources: https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/research-articles/address-line-2 https://baymard.com/research-articles/avoiding-repeat-form-errors https://baymard.com/research-articles/mobile-ecommerce-checkout-forms https://baymard.com/research-articles/mobile-form-usability-single-input-fields https://baymard.com/research-articles/required-optional-form-fields

### forms.native-dropdown-behaviour: Use the browser's own drop-down, not a hand-built one
medium | measure on the page | any / any

Drop-downs rely on the browser's built-in select control, at most dressed in the site's look while closed; hand-built lists are worth it only for choices that need pictures, such as colour swatches, or type-ahead for very long lists. A hand-built list must match the built-in one: reachable with the Tab key, clearly marked when it has focus, jumping to a choice when its first letters are typed, tall enough for its choices, and opening upward when there is no room below.

Check: For each drop-down check whether it is a native select element. If it is not: press Tab through the form and fail if focus skips it or no focus style shows; with it focused type the first letter of an option and fail if the selection does not move; open it near the bottom edge of a 1280×720 viewport and fail if the option list is cut off or shows fewer options than would fit.

Sources: https://baymard.com/research-articles/custom-dropdowns-cause-issues

### forms.no-fields-in-tabs-or-panels: Do not spread form fields over tabs or folding panels
medium | measure on the page | any / contact

Form fields are not divided over tabs or over panels that open and close in any order, because visitors cannot tell whether the hidden parts are sent too or whether each part needs saving first. Fields that all belong to the request are listed in the open or split into consecutive steps, an either-or choice such as pick-up or delivery is offered with radio buttons, and add-ons of which several may apply with checkboxes.

Check: Fail if a form's inputs sit inside tab panels, or inside accordion panels that can be opened in any order, with one send or save button for the lot. Pass for a strictly sequential step flow, and for parts that are switched by radio buttons or checkboxes.

Sources: https://baymard.com/research-articles/accordion-and-tab-design

### forms.no-separate-apply-button: Do not make visitors press “Apply” inside a form
medium | measure on the page | any / contact

An order, booking or inquiry step has one main button, and whatever the visitor types or picks on the way is taken over by itself, with no extra button inside the form to apply, save or update a part of it; only a discount or gift code may keep its own button, and pages for editing account details are a separate case. Such buttons are overlooked, so the entry is lost or an odd error turns up, or they are mistaken for the main button, and a different look or name does not cure this.

Check: In each order, booking or contact form (not account-settings pages) fill in the fields beside every button other than the main send / continue button, leave that inner button unpressed, and press the main button. Fail if the entry is dropped or an error appears because the inner button was not pressed. Ignore a button next to a discount or gift code field.

Sources: https://baymard.com/blog/button-design https://baymard.com/research-articles/checkout-usability-apply-buttons

### forms.no-unneeded-personal-details: Do not require private details you can do without
medium | read the content | any / contact

A form asks only for personal details the business truly needs for this request: date of birth, gender and the like are left out or made optional, with a choice that lets the visitor decline, and whatever stays required without an obvious need gets a reason next to it. Where the law demands an age check, the least revealing version is asked, such as the birth year alone.

Check: In each form list the fields that ask for date of birth, age, gender or any contact detail beyond one e-mail and one phone number. Fail if such a field has required = true and no helpText giving the reason; for gender also fail if no option lets the visitor decline to answer.

Sources: https://baymard.com/blog/ux-design-principles https://baymard.com/research-articles/checkout-experience-seemingly-unnecessary-information https://baymard.com/research-articles/explain-phone-number-field

### forms.one-field-per-value: Ask for a name or a phone number in one field
medium | read the content | any / contact

One piece of information gets one field: a single full-name field instead of first and last name, one phone field instead of separate boxes for code and number. Split boxes interrupt typing on a phone and leave it unclear which parts are required, and people tend to type their whole name into the first box and then have to undo it.

Check: In each form section look for neighbouring fields whose labels are parts of one value: first name + last name (also middle name or title), or a phone number divided into code and number fields. Fail when such a split exists.

Sources: https://baymard.com/blog/form-design https://baymard.com/blog/input-fields https://baymard.com/research-articles/checkout-flow-average-form-fields https://baymard.com/research-articles/mobile-checkout https://baymard.com/research-articles/mobile-form-usability-single-input-fields

### forms.questionnaire-shows-length-and-answer-type: Tell people how long a questionnaire is and how to answer
medium | read the content | service, shop / any

A step-by-step questionnaire, quiz or needs finder says before it starts roughly how many questions or minutes it takes, shows the current position with a way back while it runs, says whether answers are kept if the visitor leaves, and makes clear on each question whether one or several answers may be chosen (checkboxes for several, radio buttons for one, even when the options are pictures).

Check: For each multi-step form of 3 or more steps that is not the order form: fail if its first screen gives no question count or time estimate, if its steps lack a progress indicator and a back control, or if a question with picture options does not state whether one or several answers are allowed.

Sources: https://baymard.com/research-articles/new-research-consumables-subscription-services

### forms.single-column: Lay the form out in one column
medium | measure on the page | any / contact

Form fields run down a single column, so the eye travels one way and no field is skipped or mistaken for part of another group. Two or three short fields that belong to one value may share a line (the parts of a date, city and postcode, card expiry and security code), but the form as a whole is never set in two columns, not even with a divider between them.

Check: At 1280px width group each form's inputs by row (same top offset). Fail if any row holds two or more inputs that are not parts of one value (allowed together: date parts, name parts, city + region + postcode, card number + expiry + security code), or if any row holds four or more inputs.

Sources: https://baymard.com/blog/form-design https://baymard.com/research-articles/avoid-multi-column-forms

### forms.card-fields-in-card-order: Order card fields the way the card reads
low | read the content | shop, service, tour / contact

Card fields follow the order in which the details appear on the card: card number first, then expiry date, then the name if it is asked at all, and the security code last because it sits on the back. A different order makes people type the number into the name field and flip the card more than once. Leaving out the name field is fine.

Check: Read the order of the card fields in the payment form. Fail if the card number is not the first card field, or if the security code is not the last.

Sources: https://baymard.com/research-articles/credit-card-form-ux-llbean

### forms.card-type-auto-detect: Recognise the card type from the number
low | measure on the page | shop, service, tour / contact

The payment form works out the card type from the first digits of the number and shows it, for example as a logo inside the field, instead of asking the visitor to pick the type. Logos of accepted cards stay small and sit beside or after the number field, never above it as a row that looks like a choice to click; a short line of text naming the accepted cards also works. Knowing the type lets the form format the number and point to the right place for the security code.

Check: Inspect the payment form. Fail if it has a field, drop-down, radio group or clickable logos asking for the card type, or if a row of static card logos sits above or before the card number field.

Sources: https://baymard.com/blog/credit-card-patterns https://baymard.com/blog/payment-ux https://baymard.com/research-articles/credit-card-field-auto-format-spaces https://baymard.com/research-articles/credit-card-form-ux-llbean https://baymard.com/research-articles/mobile-ecommerce-checkout-forms

### forms.hide-rarely-used-fields: Tuck rarely needed optional fields behind a link
low | read the content | any / contact

Optional fields that only a minority of visitors use (a second address line, company name, discount code, a separate billing address, extra phone numbers) stay folded behind a clearly visible link or checkbox and open on request, unless a large share of visitors really uses them. An open optional box makes everyone stop and wonder whether it concerns them, and a visible discount-code box sends some people away to hunt for a code.

Check: In each form find fields with required = false whose label names a rarely used kind: second address line or apartment, company, fax, extra phone, discount or promo code, separate billing address. Fail if such a field is an open input by default instead of sitting behind a reveal link or checkbox.

Sources: https://baymard.com/blog/ecommerce-cro https://baymard.com/blog/form-design https://baymard.com/blog/input-fields https://baymard.com/blog/payment-ux https://baymard.com/research-articles/address-line-2 https://baymard.com/research-articles/checkout-2024-launch https://baymard.com/research-articles/checkout-flow-average-form-fields https://baymard.com/research-articles/mobile-ecommerce-checkout-forms https://baymard.com/research-articles/required-optional-form-fields

### forms.security-code-hint: Show where to find the card's security code
low | measure on the page | shop, service, tour / contact

The security code field has a hint right at the field, ideally with a small picture, showing where the code sits on the card and how many digits it has. Once the card type is known, the hint matches that type, because some cards carry the code on the front and use four digits. Many people do not know what the field's abbreviation means.

Check: Find the security code field in the payment form. Fail if it has no visible hint, help icon or picture next to it explaining where the code is found and how long it is.

Sources: https://baymard.com/blog/credit-card-patterns https://baymard.com/blog/payment-ux https://baymard.com/research-articles/mobile-checkout
