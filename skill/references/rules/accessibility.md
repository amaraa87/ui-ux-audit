# Accessibility: 14 rules

## Contents

- accessibility.controls-and-fields-have-names (high): Give every button and field a name software can read
- accessibility.errors-not-shown-by-colour-alone (high): Show form errors with words, not just a colour
- accessibility.image-links-say-where-they-lead (high): Make clickable pictures and icons say where they lead
- accessibility.keyboard-works-with-visible-focus (high): Make everything usable by keyboard, with a visible focus mark
- accessibility.controls-built-as-what-they-are (medium): Build buttons, links, tabs and pop-ups as what they are
- accessibility.link-text-names-destination (medium): Write link text that names the destination
- accessibility.meaningful-images-have-text (medium): Describe every meaningful picture in a short text
- accessibility.no-overlay-widget-substitute (medium): Build accessibility in; do not rely on an overlay plug-in
- accessibility.no-words-or-tables-inside-pictures (medium): Do not lock words or tables inside pictures
- accessibility.notice-not-colour-only (medium): Mark warnings with an icon and words, not colour alone
- accessibility.page-titles-and-heading-order (medium): Give each page its own title and orderly headings
- accessibility.text-contrast-sufficient (medium): Keep text clearly distinct from its background
- accessibility.works-when-zoomed (medium): Let visitors zoom in without breaking the page
- accessibility.decorative-images-empty-alt (low): Mark purely decorative pictures so screen readers skip them

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding.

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

Everything on the site can be reached and operated with the keyboard alone: Tab and Shift+Tab move through menus, list items, filters and form fields in a sensible order, Enter activates them, and nothing traps the focus. The focused element is always visibly marked, and a skip link at the top jumps past the menu to the main content.

Check: At 1280px press Tab repeatedly from the top of each page. Fail if any link, button or field never receives focus; if the focused element looks the same as when unfocused (no outline, border or background change); if the order jumps against the visual order; if focus cannot leave a component with Tab or Shift+Tab; or if the first focusable element is not a link to the main content.

Sources: https://baymard.com/blog/website-usability https://baymard.com/research-articles/accessibility-benchmark-launch https://baymard.com/research-articles/european-accessibility-act-2025 https://baymard.com/research-articles/links-accessibility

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

Every page has its own accurate browser title, ideally also showing where the page sits within the site. Headings are marked up as real headings and descend in order from a main heading without skipping levels, and the main page regions are marked as landmarks, so screen-reader users can jump around the page the way sighted visitors scan it.

Check: Per page: fail if the title element is missing, empty, or identical to another page's title. Read the h1 to h6 sequence and fail if there is no h1, if a level is skipped going down (an h2 followed by an h4), or if visually prominent section titles are not heading elements. Fail if the page lacks navigation and main landmarks.

Sources: https://baymard.com/research-articles/european-accessibility-act-2025

### accessibility.text-contrast-sufficient: Keep text clearly distinct from its background
medium | measure on the page | any / any

Normal-size text, including link text, button labels and placeholder text, contrasts with its background by at least 4.5:1. Large text such as headings, and the outlines of buttons and form fields, reach at least 3:1. Words that sit on a picture keep at least 3:1 against the picture.

Check: Compute the contrast ratio of every text colour against its effective background at 1280px and 390px, including placeholders and unselected buttons or chips. Fail below 4.5:1 for normal text and below 3:1 for large headings and for button and field borders.

Sources: https://baymard.com/blog/ux-design-examples https://baymard.com/blog/website-usability https://baymard.com/research-articles/european-accessibility-act-2025 https://baymard.com/research-articles/informational-image-accessibility https://baymard.com/research-articles/links-accessibility

### accessibility.works-when-zoomed: Let visitors zoom in without breaking the page
medium | measure on the page | any / any

People with weaker eyesight enlarge pages with the browser's zoom or by pinching, so the site never blocks zooming, and its text and pictures stay usable when enlarged.

Check: Check the viewport meta tag and fail if it sets user-scalable=no or a maximum-scale below 2. At 1280px width with the browser zoomed to 200%, fail if any text is clipped or overlaps, or if the page needs horizontal scrolling.

Sources: https://baymard.com/blog/ux-design-principles https://baymard.com/blog/website-usability

### accessibility.decorative-images-empty-alt: Mark purely decorative pictures so screen readers skip them
low | measure on the page | any / any

A picture that is there only for looks (a background, a mood photo), or whose message is already written right next to it, carries an empty alternative text. The attribute itself is still present, so a screen reader passes over the picture instead of reading its file name.

Check: List the images used as section backgrounds or mood pictures, and the images whose alt repeats the adjacent heading or caption word for word. Fail when such an image has no alt attribute at all, or when its alt holds a description or the repeated text instead of being empty (alt="").

Sources: https://baymard.com/research-articles/accessibility-benchmark-launch https://baymard.com/research-articles/decorative-functional-image-accessibility https://baymard.com/research-articles/informational-image-accessibility
