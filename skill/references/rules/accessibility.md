# Accessibility: 36 rules

Read the contents list, then only the entries that fit the task: search this file for `### <id>`.

## Contents

- accessibility.controls-and-fields-have-names (high): Give every button and field a name software can read
- accessibility.errors-not-shown-by-colour-alone (high): Show form errors with words, not just a colour
- accessibility.image-links-say-where-they-lead (high): Make clickable pictures and icons say where they lead
- accessibility.keyboard-works-with-visible-focus (high): Make everything usable by keyboard, with a visible focus mark
- accessibility.drag-has-tap-alternative (high): Give every drag, swipe or pinch a simple tap alternative
- accessibility.no-keyboard-trap (high): Never trap keyboard focus inside a widget or pop-up
- accessibility.no-rapid-flashing (high): Show nothing that flashes more than three times a second
- accessibility.sign-in-without-memory-test (high): Let people sign in without a memory test or puzzle
- accessibility.time-limits-can-be-extended (high): Warn before a time limit ends and let visitors extend it
- accessibility.works-in-both-orientations (high): Let the page work both upright and sideways
- accessibility.controls-built-as-what-they-are (medium): Build buttons, links, tabs and pop-ups as what they are
- accessibility.link-text-names-destination (medium): Write link text that names the destination
- accessibility.meaningful-images-have-text (medium): Describe every meaningful picture in a short text
- accessibility.no-overlay-widget-substitute (medium): Build accessibility in; do not rely on an overlay plug-in
- accessibility.no-words-or-tables-inside-pictures (medium): Do not lock words or tables inside pictures
- accessibility.notice-not-colour-only (medium): Mark warnings with an icon and words, not colour alone
- accessibility.page-titles-and-heading-order (medium): Give each page its own title and orderly headings
- accessibility.text-contrast-sufficient (medium): Keep text clearly distinct from its background
- accessibility.works-when-zoomed (medium): Let visitors zoom in without breaking the page
- accessibility.controls-and-icons-stand-out (medium): Make field borders, icons and state marks stand out
- accessibility.fields-declare-their-purpose (medium): Mark personal-detail fields so browsers can fill them in
- accessibility.hover-content-stays-and-closes (medium): Make tooltips and hover menus stay open and easy to close
- accessibility.meaning-not-by-colour-alone (medium): Do not let colour alone carry a meaning
- accessibility.moving-content-can-be-paused (medium): Let visitors pause anything that moves or plays by itself
- accessibility.no-asking-twice (medium): Do not ask for the same information twice in one process
- accessibility.no-surprise-on-focus-or-input (medium): Do not move visitors elsewhere when they focus or fill a field
- accessibility.page-language-declared (medium): Declare the language of the page and of foreign passages
- accessibility.reflows-at-320px (medium): Fit the page into a 320px-wide screen without sideways scrolling
- accessibility.skip-repeated-blocks (medium): Offer a way to skip the header and menu on every page
- accessibility.status-messages-announced (medium): Announce on-page messages such as “added to basket” to screen readers
- accessibility.tables-and-lists-marked-up (medium): Build tables and lists as real tables and lists
- accessibility.text-spacing-survives (medium): Let readers widen text spacing without losing content
- accessibility.videos-have-captions (medium): Give videos captions and audio recordings a written version
- accessibility.decorative-images-empty-alt (low): Mark purely decorative pictures so screen readers skip them
- accessibility.help-in-same-place (low): Keep help and contact links in the same place on every page
- accessibility.respects-reduced-motion (low): Tone down motion for visitors who ask for less

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. A check describes the whole test: on a live site run the read-only part and report the rest as not tested.

### accessibility.controls-and-fields-have-names: Give every button and field a name software can read
high | measure on the page | any / any

Every control a visitor can operate (buttons, icon-only buttons such as the menu toggle, gallery arrows, help icons, form fields) has a name that assistive software can read, and that name contains the wording of the visible label; it may add context but must not say something different. Form fields use real labels, related fields sit in a named group, and a required mark or format hint is present in the markup, not only visually.

Check: Compute the accessible name of every button, link, input, select and textarea. Fail when the name is empty; when a visible text label exists and its words are not contained in the name; when a set of radio buttons or address fields has no named group (fieldset with legend, or a labelled group role); or when a field shown as required lacks the required attribute.

Sources: https://baymard.com/blog/website-usability https://baymard.com/research-articles/accessibility-benchmark-launch https://baymard.com/research-articles/european-accessibility-act-2025 https://baymard.com/research-articles/names-accessibility

### accessibility.errors-not-shown-by-colour-alone: Show form errors with words, not just a colour
high | measure on the page | any / contact

When a form field fails validation, the problem is shown by more than a colour change: a written message appears right at the field, the field gets a clearly different outline, and the message is exposed to assistive technology so screen-reader users learn that an error occurred. The message states what format is accepted.

Check: Submit each form with an invalid value in every field. Fail when the only visible change is a colour (label or border turns red) with no message text adjacent to the field, or when the message is not tied to the field in the markup (for example aria-describedby with aria-invalid, or a live region).

Sources: https://baymard.com/research-articles/european-accessibility-act-2025

### accessibility.image-links-say-where-they-lead: Make clickable pictures and icons say where they lead
high | measure on the page | any / any

A picture or icon that works as a link or button has alternative text naming its action or destination: a heart icon reads as saving to favourites, a category picture as that category. A vague word or a description of how the picture looks does not do. A banner with several clickable areas names each area, and its main text states the offer the picture shows.

Check: For every a or button element whose only content is an image or icon, compute its accessible name. Fail if the name is empty, is a file name or URL, or is a generic word such as image, banner, details or click here. For image maps, test every area element the same way.

Sources: https://baymard.com/research-articles/accessibility-benchmark-launch https://baymard.com/research-articles/decorative-functional-image-accessibility https://baymard.com/research-articles/links-accessibility

### accessibility.keyboard-works-with-visible-focus: Make everything usable by keyboard, with a visible focus mark
high | measure on the page | any / any

Keyboard users can reach and operate the controls needed for the task. Focus follows a meaningful order, remains visible and can leave each component. Repeated content has a way to be bypassed.

Check: Follow the task at the relevant viewport and state. Use Tab and Shift+Tab to move between widgets and the widget’s expected keys within it. Check visible focus, escape routes, focus order and restore behavior after dismissing dialogs. Look for a usable mechanism to bypass repeated content.

Sources: https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html

### accessibility.drag-has-tap-alternative: Give every drag, swipe or pinch a simple tap alternative
high | measure on the page | any / any

Anything worked by dragging, swiping or pinching (a slider, a sortable list, a map, a swipe-only gallery) can also be done with plain taps or clicks: arrow buttons, plus and minus buttons, a click on the track, a typed field or a menu. Keyboard support alone is not enough, because some people use only a pointer and cannot hold and move it.

Check: At 390px with touch and at 1280px with a mouse, find each control that reacts to dragging, swiping or a two-finger gesture: sliders, carousels, maps, sortable lists, drag-and-drop boards, crop and drawing tools. Try to get the same result with single taps or clicks only. Fail when the page offers no such way. Exempt: scrolling and other gestures the browser itself provides, an unmodified browser control such as a native range input, and movement that is essential, such as writing a signature. Controls behind sign-in: report as not tested.

WCAG 2.2: 2.5.7 Dragging Movements, Level AA; 2.5.1 Pointer Gestures, Level A

Sources: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html

### accessibility.no-keyboard-trap: Never trap keyboard focus inside a widget or pop-up
high | measure on the page | any / any

Wherever the keyboard can go, it can also leave: Tab, Shift+Tab, the arrow keys or Esc take focus out of every embedded map, media player, editor, date picker and third-party frame. A dialog may hold focus while it is open as long as the keyboard can close it. If leaving needs any other key, the page says which.

Check: At 1280px, Tab into each embedded or custom component in turn: maps, video and audio players, carousels, text editors, date pickers, chat widgets, consent banners, iframes, open dialogs and menus. From inside, press Tab and Shift+Tab repeatedly, then the arrow keys, then Esc. Fail when focus cannot get back to the rest of the page, or for a dialog when no key and no focusable button closes it, and no visible instruction names another key. Components that appear only after sign-in or payment: report as not tested.

WCAG 2.2: 2.1.2 No Keyboard Trap, Level A

Sources: https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html

### accessibility.no-rapid-flashing: Show nothing that flashes more than three times a second
high | judge | any / any

No part of a page flashes more than three times in any one second: not a video, an animated picture, an advert or an effect. Rapid flashing can set off a seizure faster than the visitor can switch it off, so a stop button does not make it acceptable. Only flashes small or faint enough to stay under the criterion's thresholds are allowed.

Check: Watch the first view of each page, every animated picture and advert, and the opening of each video at its largest size, with short clips left to loop. Fail when an area visibly flashes (light to dark and back, or to and from strong red) more than three times within one second. Where the flashing area is small or faint and may stay under the criterion's size and brightness thresholds, do not guess: run a flash-analysis tool on a screen recording, or report as not tested. Slower blinking is judged by accessibility.moving-content-can-be-paused.

WCAG 2.2: 2.3.1 Three Flashes or Below Threshold, Level A

Sources: https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html

### accessibility.sign-in-without-memory-test: Let people sign in without a memory test or puzzle
high | measure on the page | any / any

Signing in never depends on remembering, retyping or working something out unless there is a way round it. Password and one-time-code fields accept paste and password managers, and a distorted-text, sum or puzzle test comes with another route that is not a test of memory or reasoning. Picking out pictures of everyday objects is allowed at this level.

Check: On the sign-in, password-reset and code-entry pages, without submitting: paste a string into the user name, password and one-time-code fields. Fail when a field refuses the paste, keeps only the first character of a pasted code, or a script stops the browser or a password manager from filling it. Fail when the form asks for chosen characters of a password (the 1st, 3rd and 5th) or shows a distorted-text, sum or puzzle test, and the page offers no other route such as signing in with the device itself or through another provider. A test that only asks to recognise objects in pictures passes. Sign-up forms are not judged here. Tests that appear only after failed attempts, and steps that need a real account, cannot be reached: report as not tested.

WCAG 2.2: 3.3.8 Accessible Authentication (Minimum), Level AA

Sources: https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html

### accessibility.time-limits-can-be-extended: Warn before a time limit ends and let visitors extend it
high | measure on the page | any / any

Where a session, a held basket or a form runs against a clock, the visitor can switch the limit off or lengthen it beforehand, or is warned before it ends and can extend it with one simple action, with at least 20 seconds to respond and at least ten extensions. Exempt are limits that belong to a real-time event such as an auction, limits that cannot be extended without spoiling the activity, and limits longer than 20 hours.

Check: Without signing in, look for time limits: a visible countdown on a basket, booking or checkout step, a notice that the session or reservation will expire, a meta refresh or timed redirect in the page source. Where a limit is short enough to watch, stay idle until it runs out. Fail when the page reloads, redirects or drops the entries with no warning, when the warning leaves under 20 seconds to respond, or when nothing lets the visitor extend or switch off the limit. Do not fail a limit that is essential (seats held while others wait, an auction) or longer than 20 hours. Rotating banners are not judged here. A limit that cannot be reached in the run or sits behind sign-in: report as not tested.

WCAG 2.2: 2.2.1 Timing Adjustable, Level A

Sources: https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html

### accessibility.works-in-both-orientations: Let the page work both upright and sideways
high | measure on the page | any / any

The site works with the screen held upright or sideways and never tells visitors to turn their device; some people have a phone or tablet fixed in one position, for instance on a wheelchair. Only content that makes sense in one orientation alone, such as a piano keyboard or a bank cheque, may be locked.

Check: Load each page at 390x844 and again at 844x390 with a touch device profile. Fail when either view shows a message asking to rotate the device, when the content is drawn turned on its side (a style rule or script that locks the orientation), or when content or controls offered in one orientation cannot be reached in the other. A layout that merely rearranges itself for the new size passes.

WCAG 2.2: 1.3.4 Orientation, Level AA

Sources: https://www.w3.org/WAI/WCAG22/Understanding/orientation.html

### accessibility.controls-built-as-what-they-are: Build buttons, links, tabs and pop-ups as what they are
medium | measure on the page | any / any

Controls use the browser's own elements wherever one exists: a real link for going somewhere, a real button for doing something. Custom-built parts declare their type, so tabs are announced as tabs and a pop-up as a dialog with a name of its own and with keyboard focus moved into it. A clickable generic box with no declared type leaves screen-reader users guessing what it is and how to operate it.

Check: Find elements that react to clicks but are not a, button, input or select and carry no role attribute; find a elements without href that act as buttons; find tab sets whose items lack role="tab". Open every overlay and fail if its container lacks role="dialog" or "alertdialog" with an accessible name, or if keyboard focus stays on the page behind it.

Sources: https://baymard.com/blog/website-usability https://baymard.com/research-articles/links-accessibility https://baymard.com/research-articles/names-accessibility https://baymard.com/research-articles/roles-accessibility

### accessibility.link-text-names-destination: Write link text that names the destination
medium | measure on the page | any / any

Each link's text tells where it goes without help from its surroundings: several links that all read Details or Learn more but lead to different places are told apart by their own wording, visibly or in the name a screen reader announces. Links to the same destination use the same wording everywhere, link text is not typed in capital letters (a screen reader may spell it out letter by letter), and no link is left without text.

Check: On each page collect every link's accessible name and target. Fail when a name is empty or is a bare URL; when two links share a name but point to different targets; when nav and footer use two different names for the same target; or when a name's source text is written entirely in capitals.

Sources: https://baymard.com/research-articles/accessibility-benchmark-launch https://baymard.com/research-articles/links-accessibility

### accessibility.meaningful-images-have-text: Describe every meaningful picture in a short text
medium | measure on the page | any / any

Every picture that tells the visitor something (an item photo, a diagram, a badge, rating stars) carries alternative text stating its core message in a few words; it need not list every visual detail. A picture built from several independent parts, such as a photo with a separate badge on it, names each part. Without this text a screen reader skips the picture or reads out its file name.

Check: For every img and every element with role="img" that is not marked decorative: fail if the alt attribute (or accessible name) is missing, if it is a file name or URL, or if it is only a placeholder word such as image, photo or picture. Then give an AI judge the picture and its alt and fail it when the main message of the picture is absent from the text.

Sources: https://baymard.com/blog/website-usability https://baymard.com/research-articles/accessibility-benchmark-launch https://baymard.com/research-articles/european-accessibility-act-2025 https://baymard.com/research-articles/informational-image-accessibility

### accessibility.no-overlay-widget-substitute: Build accessibility in; do not rely on an overlay plug-in
medium | measure on the page | any / any

The site is made accessible in its own code: labels, text for pictures, keyboard use, contrast. A third-party accessibility overlay or widget is no substitute; such tools often malfunction, get blocked or go unnoticed by the people they target, give a false sense of compliance and can still leave the business legally exposed.

Check: Look for scripts or widgets of known accessibility overlay products and for a floating accessibility control panel. Fail if one is present; run the other accessibility checks regardless of it.

Sources: https://baymard.com/blog/website-usability

### accessibility.no-words-or-tables-inside-pictures: Do not lock words or tables inside pictures
medium | judge | any / any

Words are set as real text over or beside a picture, not painted into the picture file: text inside an image is invisible to screen readers, does not grow with the visitor's text-size tools, and shrinks to unreadable size on a phone. Detailed information such as a size chart, a specification sheet or assembly instructions is given as a real table or text, never only as a picture. Where a picture with words cannot be replaced, its alternative text sums up those words and the words keep at least 3:1 contrast against the picture.

Check: On a screenshot of each page, find pictures that contain readable words, numbers or a table. Fail when those words appear neither as live text next to the picture nor in its alt text, and always fail when the picture is a table or chart of data (rows and columns) with no real table or text version on the page.

Sources: https://baymard.com/blog/website-usability https://baymard.com/research-articles/accessibility-benchmark-launch https://baymard.com/research-articles/decorative-functional-image-accessibility https://baymard.com/research-articles/european-accessibility-act-2025 https://baymard.com/research-articles/homepage-carousel https://baymard.com/research-articles/informational-image-accessibility https://baymard.com/research-articles/mobile-app-ux-trends

### accessibility.notice-not-colour-only: Mark warnings with an icon and words, not colour alone
medium | measure on the page | any / any

A notice that warns, reports an error or confirms success carries an icon for its kind and wording that states it, on top of the usual colour (red for errors, amber for warnings, green for success, blue or neutral for plain information). People who cannot tell red from green would otherwise miss what kind of message it is. A warning or an error also tells the visitor what to do next.

Check: Trigger or find each notice bar and message box (error, warning, success, information). Fail if two kinds differ only by background or text colour, with no icon and no wording that names the kind, or if an error or warning gives no instruction or link for the next step.

Sources: https://baymard.com/blog/banner-ui

### accessibility.page-titles-and-heading-order: Give each page its own title and orderly headings
medium | measure on the page | any / any

Use an accurate browser title, meaningful heading structure and useful landmarks so people can navigate.

Check: Check whether the title describes the page. Compare visible section labels with the heading outline exposed to assistive technology. Review apparent level skips, missing landmarks and repeated titles in context. A single h1 is a convention.

Sources: https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html https://www.w3.org/WAI/tutorials/page-structure/headings/

### accessibility.text-contrast-sufficient: Keep text clearly distinct from its background
medium | measure on the page | any / any

Apply WCAG 2.2 AA text contrast to the rendered foreground and background. Normal text needs 4.5:1 and large text needs 3:1, including when text is over a photo. Check the exemptions in the criterion. Essential control boundaries and graphics use the separate non-text contrast criterion.

Check: Check text, including placeholders, under the relevant themes and states. Verify the effective background across photos or gradients. Use unrounded ratios for the threshold comparison. Verify control boundaries under 1.4.11 where the boundary communicates the control or state.

Sources: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html

### accessibility.works-when-zoomed: Let visitors zoom in without breaking the page
medium | measure on the page | any / any

People with weaker eyesight enlarge pages with the browser's zoom or by pinching, so the site never blocks zooming, and its text and pictures stay usable when enlarged.

Check: Check the viewport meta tag and fail if it sets user-scalable=no or a maximum-scale below 2. At 1280px width with the browser zoomed to 200%, fail if any text is clipped or overlaps, or if the page needs horizontal scrolling.

Sources: https://baymard.com/blog/ux-design-principles https://baymard.com/blog/website-usability

### accessibility.controls-and-icons-stand-out: Make field borders, icons and state marks stand out
medium | measure on the page | any / any

The parts a visitor needs in order to spot a control or read its state contrast at least 3:1 with what lies next to them: the border of a text field, an icon without a label, the tick in a checkbox, the focus mark, the selected tab. So do the parts of a chart or icon needed to understand it. Disabled controls and controls left in the browser's default look are exempt.

Check: At 1280px and 390px, in each theme, compute the contrast between: the border or fill of each text field, select, checkbox and radio button and the background around it; each icon that has no text label and its background; the tick, dot or slider thumb that shows a checked or chosen state and the control around it; the focus mark (Tab to each control) and the background it sits on; each line, bar or slice of a chart and its neighbours. Fail under 3:1, comparing unrounded values. Skip disabled controls, unstyled browser-default controls, logos, flags, photos, and the border of a button whose visible text already identifies it. A hover effect need not reach 3:1 as long as the control does not lose contrast.

WCAG 2.2: 1.4.11 Non-text Contrast, Level AA

Sources: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html

### accessibility.fields-declare-their-purpose: Mark personal-detail fields so browsers can fill them in
medium | measure on the page | any / any

Each field that asks for the visitor's own details (name, e-mail, phone, address, birthday, user name) states in the markup what it collects, so the browser can fill it in and assistive tools can show a familiar icon beside it. Fields about someone else, such as a gift recipient, need not.

Check: For every input, select and textarea that collects information about the visitor themselves, read the autocomplete attribute. Fail when it is missing, holds only on or off, or holds a value that does not fit the field (autocomplete="name" on a phone field). The value is the matching token of the HTML autofill list: name, given-name, family-name, tel, bday, username and so on, with billing or shipping in front where a form has both addresses. Skip fields about another person and fields that are not personal details (search, quantity, message). Forms behind sign-in: report as not tested.

WCAG 2.2: 1.3.5 Identify Input Purpose, Level AA

Sources: https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html

### accessibility.hover-content-stays-and-closes: Make tooltips and hover menus stay open and easy to close
medium | measure on the page | any / any

Content that appears when a control is hovered or focused, such as a custom tooltip, a sub-menu or a preview card, can be closed without moving the pointer or the focus (usually with Esc), stays open while the pointer moves onto it, and does not vanish by itself while it still applies.

Check: At 1280px, hover over and then Tab to each control that reveals extra content. For each one: press Esc without moving the pointer, and fail if the content stays and covers other content; move the pointer from the trigger onto the new content, and fail if it closes on the way; keep the pointer or focus still for several seconds, and fail if the content disappears by itself. Exempt from the Esc test: content that only reports an input error, or that covers nothing but empty space. Not judged here: browser tooltips from the title attribute, and dialogs that take focus.

WCAG 2.2: 1.4.13 Content on Hover or Focus, Level AA

Sources: https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html

### accessibility.meaning-not-by-colour-alone: Do not let colour alone carry a meaning
medium | judge | any / any

Wherever colour tells visitors something (a status dot or badge, the series in a chart, a figure shown in green or red), a second visible cue says the same: a word, an icon, a shape, a pattern. A clear difference in lightness between the two colours, 3:1 or more, also counts, unless the visitor has to recognise the colour itself, as with green for valid and red for invalid.

Check: At 1280px and 390px, list the places where elements differ only in colour and the difference means something: status badges and dots, chart lines, bars, slices and legend keys, figures coloured for a rise or fall, colour-coded categories. View the page in greyscale (filter: grayscale(1) on the root element). Fail when the elements can no longer be told apart and no text, icon, shape or pattern separates them. Where the only cue is two colours, compute their contrast: pass at 3:1 or more if seeing a difference is enough, fail if the visitor must know which colour it is. Judged by other rules: links in text (navigation.links-look-like-links), form errors (accessibility.errors-not-shown-by-colour-alone), notices (accessibility.notice-not-colour-only), chosen options (detail.option-states-clear), required marks (forms.mark-required-and-optional) and availability (checkout-inquiry.available-dates-visible, list.mark-unavailable-on-list-items).

WCAG 2.2: 1.4.1 Use of Color, Level A

Sources: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html

### accessibility.moving-content-can-be-paused: Let visitors pause anything that moves or plays by itself
medium | measure on the page | any / any

Anything that starts moving, blinking or scrolling by itself beside other content and goes on for more than five seconds (a rotating banner, a background video, a news ticker, an animated illustration) has a control to pause, stop or hide it. Content that keeps updating by itself, such as a live feed, has one however short it runs, or a setting for how often it updates. Sound that starts by itself and lasts more than 3 seconds can be paused, stopped or turned down on the page itself.

Check: Load each page at 1280px and 390px and leave it untouched. List what moves, blinks, scrolls or updates by itself: autoplaying video and audio, animations, tickers, rotating banners, animated pictures, live feeds. For each moving item still running after five seconds, and for each self-updating item whatever its length, look for a pause, stop or hide control (for updates a frequency setting also does) that works by click and by keyboard and leaves the rest of the page usable; a pause that holds only while focus stays on the item does not count. Fail when there is none. For sound that plays by itself for more than 3 seconds, fail when the page has no pause, stop or volume control of its own. Exempt: a loading indicator shown while nothing else can be done, and movement that is essential to the activity.

WCAG 2.2: 2.2.2 Pause, Stop, Hide, Level A; 1.4.2 Audio Control, Level A

Sources: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html

### accessibility.no-asking-twice: Do not ask for the same information twice in one process
medium | measure on the page | any / any

Within one process, such as a checkout or a booking, anything the visitor has already entered is filled in for them or can be picked or copied on the same page, for instance with a box to use the delivery address for billing. The browser's own autofill does not count; the site has to supply it. Asking again is allowed when repeating is the point of the task, for security such as confirming a new password, or when the earlier entry is no longer valid.

Check: Without submitting anything, inspect each form page that can be reached. List the fields that ask again for something requested earlier in the same process: billing details after delivery details, a name, e-mail address or phone number asked a second time. Fail when such a field is empty and the page gives no way to reuse the earlier value: no pre-filled value, no “same as” box, no list to pick from, and the earlier value not shown on the same page where it can be copied (a repeat field that blocks paste fails). Do not fail a repeated new-password field. Steps that open only after a submission or payment: report as not tested.

WCAG 2.2: 3.3.7 Redundant Entry, Level A

Sources: https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html

### accessibility.no-surprise-on-focus-or-input: Do not move visitors elsewhere when they focus or fill a field
medium | measure on the page | any / any

Putting focus on a control never by itself opens a new window, sends a form, loads another page or throws focus somewhere else. Picking an option, ticking a box or typing does not do so either, unless the page said beforehand that it would. Content that updates in place, such as a filtered list or a new total, is fine.

Check: At 1280px, Tab through every control without activating anything. Fail when focus alone opens a dialog or new window, submits a form, loads another page or moves focus elsewhere. Then change each select, radio button, checkbox and text field in forms, filters and language or country switches, by keyboard and by pointer, using made-up values and pressing no submit button. Fail when the change alone loads a different page, opens a new window, submits the form or moves focus, and no text before the control said it would. A list, price or section that updates in place while focus stays put passes. Controls whose change would place an order or send personal data: report as not tested.

WCAG 2.2: 3.2.1 On Focus, Level A; 3.2.2 On Input, Level A

Sources: https://www.w3.org/WAI/WCAG22/Understanding/on-focus.html https://www.w3.org/WAI/WCAG22/Understanding/on-input.html

### accessibility.page-language-declared: Declare the language of the page and of foreign passages
medium | measure on the page | any / any

The page states its main language in the markup, and a passage in another language states its own, so screen readers switch to the right pronunciation. Names, technical terms and borrowed words that have become part of the surrounding language need no mark.

Check: Read the lang attribute of the html element. Fail when it is missing, empty, not a valid language code, or names a language other than the one most of the visible text is written in. Then find sentences, blocks and language-switch links written in a different language from the page, and fail each one that has no lang attribute of its own, on the element or an ancestor below html. Skip proper names, technical terms and single borrowed words. Check every language version of the site, because a translated page often keeps the code of the original.

WCAG 2.2: 3.1.1 Language of Page, Level A; 3.1.2 Language of Parts, Level AA

Sources: https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html

### accessibility.reflows-at-320px: Fit the page into a 320px-wide screen without sideways scrolling
medium | measure on the page | any / any

At a width of 320 CSS pixels, which is what a 1280px window shows at 400% zoom, everything can be read and used by scrolling in one direction only. Parts that need two dimensions (a data table, a map, a diagram, a video, a toolbar that must stay in view) may scroll sideways, but the ordinary text around them still wraps.

Check: Set the viewport to 320px wide, or 1280px at 400% browser zoom. Load each page and open its menus, dialogs and forms. Fail when the page scrolls sideways because of ordinary content (text, forms, cards, navigation), when text or controls are cut off or overlap, or when content or a function present at 1280px is gone with no way to reach it. Pass a sideways scrollbar caused only by a data table, map, diagram or video, and sideways-scrolling rows whose single panels each fit in 320px. Content written in a vertical script is tested at a height of 256px instead.

WCAG 2.2: 1.4.10 Reflow, Level AA

Sources: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html

### accessibility.skip-repeated-blocks: Offer a way to skip the header and menu on every page
medium | measure on the page | any / any

Keyboard and screen-reader users can get past the header, the menu and other blocks repeated on every page without stepping through each link. Either a “skip to content” link is the first thing Tab reaches, or the page's regions (header, navigation, main content, footer) or its section headings are marked up so that assistive software can jump between them.

Check: Load each page type at 1280px and press Tab once. Pass when the first focused element is a link that becomes visible, its target exists, and after activating it the next Tab lands inside the main content rather than back in the menu. Otherwise pass when the main content sits in a main element or role="main" with the repeated blocks outside it in header, nav and footer regions, or when a heading marks the start of the main content. Fail when none of these is present, or when a skip link is the only mechanism and its target is missing or focus stays in the header.

WCAG 2.2: 2.4.1 Bypass Blocks, Level A

Sources: https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html

### accessibility.status-messages-announced: Announce on-page messages such as “added to basket” to screen readers
medium | measure on the page | any / any

A short message that appears without a page change and reports a result, a wait, progress or an error (“added to basket”, “18 results”, “searching…”, “no results”) is marked up so that screen readers announce it without focus having to move to it.

Check: Trigger such messages with actions that send no personal data: add an item to the basket, apply a filter, run a search, change a quantity, start a loading state. For each message that appears while focus stays where it was, inspect it and its ancestors. Pass when one of them carries role="status", role="alert", role="log" or an aria-live value. Fail when the message is plain inserted text with none of these. Not judged here: a message that takes focus or opens as a dialog, a full page reload, and the new content itself, such as the list of results. Messages that need a real order or sign-in: report as not tested.

WCAG 2.2: 4.1.3 Status Messages, Level AA

Sources: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html

### accessibility.tables-and-lists-marked-up: Build tables and lists as real tables and lists
medium | measure on the page | any / any

Structure the eye picks up from the layout is also in the markup: a grid of data is a real table whose header cells are marked as headers, and a run of bullet points or numbered steps is a real list. Otherwise a screen reader delivers a flat stream of words, with no way to tell which figure belongs to which row and column.

Check: On each page find content laid out in rows and columns (size charts, price and plan tables, opening hours, order summaries, comparison grids) and content shown as bullets, numbered steps or term-and-value pairs. Fail a data grid built from div or span elements with no table roles, and a table element whose header row or column has no th cells. Fail bullets or numbered steps made of separate paragraphs or line breaks with typed dashes, dots or numbers instead of ul, ol or dl. A table used only for layout is not judged here. Headings and page regions are judged by accessibility.page-titles-and-heading-order.

WCAG 2.2: 1.3.1 Info and Relationships, Level A

Sources: https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html

### accessibility.text-spacing-survives: Let readers widen text spacing without losing content
medium | measure on the page | any / any

Some readers override a site's spacing to make text easier to read. When line height, paragraph spacing, letter spacing and word spacing are increased, the text still fits: nothing is cut off, overlaps or disappears, and every control still works.

Check: At 1280px and 390px, add one style rule that sets, with !important, line-height 1.5, letter-spacing 0.12em and word-spacing 0.16em on every element and a bottom margin of 2em on paragraphs. Change nothing else. Fail when text is clipped by its box, overlaps other text or controls, or a control can no longer be used. Text cut to an ellipsis passes only if the full text can still be revealed or is on the linked page. Words inside pictures or canvas and captions burned into a video are exempt, and a property the page's language does not use in writing (Japanese has no paragraph spacing) is left out.

WCAG 2.2: 1.4.12 Text Spacing, Level AA

Sources: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html

### accessibility.videos-have-captions: Give videos captions and audio recordings a written version
medium | judge | any / any

Every recorded video with speech or meaningful sound has captions that carry the dialogue, who is speaking and the sounds that matter. A recording that is sound only, such as a podcast, has a transcript, and a silent video that shows information has a text or spoken version of what it shows. A clip that only repeats text already on the page, and is labelled as such, needs none.

Check: List every video and audio player on the pages audited, embedded ones included. For a video with sound, look for a caption track (a track element of kind captions or subtitles, or a captions button in the player) or captions shown in the picture, switch them on and play a short stretch. Fail when a video with speech has none. For a sound-only recording, fail when no transcript is on the page or linked beside the player. For a silent video that conveys information, fail when it has neither a text version nor a spoken track. Skip a clip that is labelled as an alternative to text on the same page. If it cannot be told whether the sound carries speech, report as not tested.

WCAG 2.2: 1.2.2 Captions (Prerecorded), Level A; 1.2.1 Audio-only and Video-only (Prerecorded), Level A

Sources: https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded.html

### accessibility.decorative-images-empty-alt: Mark purely decorative pictures so screen readers skip them
low | measure on the page | any / any

A picture that is there only for looks (a background, a mood photo), or whose message is already written right next to it, carries an empty alternative text. The attribute itself is still present, so a screen reader passes over the picture instead of reading its file name.

Check: List the images used as section backgrounds or mood pictures, and the images whose alt repeats the adjacent heading or caption word for word. Fail when such an image has no alt attribute at all, or when its alt holds a description or the repeated text instead of being empty (alt="").

Sources: https://baymard.com/research-articles/accessibility-benchmark-launch https://baymard.com/research-articles/decorative-functional-image-accessibility https://baymard.com/research-articles/informational-image-accessibility

### accessibility.help-in-same-place: Keep help and contact links in the same place on every page
low | measure on the page | any / any

Where a site offers help on several pages (a phone number or e-mail address, a contact form or chat, an FAQ or support link, a chatbot), it sits in the same position relative to the rest of the page on each of them. Nothing here demands that help exists, only that people need not hunt for it afresh on every page.

Check: At one viewport at a time (1280px, then 390px), open at least three pages of different types and list the help items repeated on them: contact details, a contact form or chat, an FAQ or support link, a chatbot. For each, note which repeated blocks come before and after it in page order, for example after the menu and before the footer links. Fail when that order differs between pages. A page that lacks the item does not fail, and a different position at another viewport width is allowed. Pages behind sign-in: report as not tested.

WCAG 2.2: 3.2.6 Consistent Help, Level A

Sources: https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html

### accessibility.respects-reduced-motion: Tone down motion for visitors who ask for less
low | measure on the page | any / any

When a visitor has switched on the reduce-motion setting of their device, the site drops movement that is there only for effect: parallax, parts that slide or grow into place while scrolling, animated page changes. This goes beyond AA: the criterion behind it, 2.3.3, is Level AAA, so a miss is a refinement to suggest, not a conformance failure.

Check: Emulate prefers-reduced-motion: reduce, reload at 1280px and 390px, then scroll the page and open menus, dialogs and galleries. Fail when parts still slide, grow, shrink or drift in response to scrolling or clicking and the movement is not needed to understand or operate the page. A change of colour or opacity that moves nothing is not motion. Also pass when the site has its own switch that turns such movement off. Movement that starts by itself is judged by accessibility.moving-content-can-be-paused.

WCAG 2.2: 2.3.3 Animation from Interactions, Level AAA (not required for A or AA)

Sources: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
