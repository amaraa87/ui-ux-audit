# Visual design: 11 rules

Read the contents list, then only the entries that fit the task: search this file for `### <id>`.

## Contents

- visual.control-states-visible-and-same (medium): Give each control clear hover, pressed, selected and disabled looks
- visual.dark-theme-parity (medium): Make every surface, icon and image follow the dark theme
- visual.icons-one-meaning-one-style (medium): Use one icon for one meaning, in one style and size
- visual.one-high-emphasis-button-per-view (medium): Give each view only one high-emphasis button
- visual.one-meaning-per-colour (medium): Give each status colour one meaning and use it everywhere
- visual.related-items-closer (medium): Put related items closer together than unrelated ones
- visual.few-type-styles (low): Use a small fixed set of text sizes and weights
- visual.motion-short (low): Keep interface animation under half a second
- visual.same-height-in-a-row (low): Give controls that sit side by side the same height
- visual.shared-edges-aligned (low): Line up the edges of elements that share a column
- visual.spacing-from-one-scale (low): Take every gap and padding from one spacing scale

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. A check describes the whole test: on a live site run the read-only part and report the rest as not tested.

### visual.control-states-visible-and-same: Give each control clear hover, pressed, selected and disabled looks
medium | measure on the page | any / any

Every interactive control changes its look when hovered, pressed, selected and disabled, and controls of the same kind show each state in the same way. A control that looks unchanged leaves people unsure whether it can be clicked or whether the click registered.

Check: For one instance of each button-like control (main button, secondary button, tab, menu item, clickable row or card), compare the computed styles of the default state with the forced :hover and :active states (force the pseudo-class in the developer tools; do not click). Fail if hover or pressed changes none of background, border, text colour, text decoration, opacity, shadow, outline or transform. For any control that has a selected or a disabled instance on the page (fields, checkboxes and options included), fail if that instance looks the same as the default one. Then compare two instances of the same kind and fail if their styles differ in the same state. Touch-only layouts are exempt from the hover part; links inside text are judged by navigation.links-look-like-links and keyboard focus by accessibility.keyboard-works-with-visible-focus.

Sources: https://www.nngroup.com/articles/button-states-communicate-interaction/ https://m3.material.io/foundations/interaction/states/applying-states

### visual.dark-theme-parity: Make every surface, icon and image follow the dark theme
medium | measure on the page | any / any

Where a dark theme exists, every screen switches completely: no panel, field, dialog or embedded widget keeps its light-theme colours, and icons and logos stay visible on the dark background.

Check: Applies only if the product has a dark theme (a prefers-color-scheme: dark rule in its CSS, or a theme switch). Emulate prefers-color-scheme: dark; use a theme switch only if it stores the choice in the browser, and set it back afterwards; otherwise report 'not tested'. On the same views as in the light theme, fail if a panel, field, dialog, menu or embedded widget has the same computed background colour as in the light theme while the page background has turned dark, or if an icon or logo has a contrast below 3:1 against its new background. Report photos or illustrations with a hard white background as leads. Text contrast in the dark theme is checked by accessibility.text-contrast-sufficient.

Sources: https://developer.apple.com/design/human-interface-guidelines/dark-mode https://web.dev/articles/prefers-color-scheme https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html

### visual.icons-one-meaning-one-style: Use one icon for one meaning, in one style and size
medium | measure on the page | any / any

An icon stands for the same thing wherever it appears, and one action is never drawn with two different icons. Icons in the same kind of control share one size and one drawing style.

Check: Across views, collect the icons inside controls (svg, img and icon-font glyphs) with their accessible name or visible label, rendered width and height, and a fingerprint of the graphic (path data or file name). Fail if one graphic carries two different names or actions, or if one action is shown with two different graphics. Within one kind of control (toolbar buttons, navigation items, row actions) fail if the rendered sizes differ. Report outline and filled styles mixed within one set as a lead for a human; a filled version used only for the selected state passes. Text labels beside icons are checked by navigation.icons-carry-text-labels.

Sources: https://designsystem.digital.gov/components/icon/ https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines https://atlassian.design/foundations/iconography https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html

### visual.one-high-emphasis-button-per-view: Give each view only one high-emphasis button
medium | measure on the page | any / any

A page, dialog, card or toolbar has at most one button in the filled, most prominent style; every other action uses a quieter style. Several loud buttons compete with each other and hide which step comes next.

Check: At 1280px, find in each view the most prominent button style (filled with the brand or action colour) and count the visible buttons that use it, per page and per dialog, card or panel. Fail if two or more different actions in the same area use it. One action repeated on every row or card of a list is reported as a lead for a human, not a failure. Pages with a form or an order action are already covered by forms.main-button-stands-out; apply this rule to dashboards, toolbars, dialogs, cards and the sections of a landing page.

Sources: https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines https://design-system.service.gov.uk/components/button/ https://atlassian.design/components/button/usage

### visual.one-meaning-per-colour: Give each status colour one meaning and use it everywhere
medium | measure on the page | any / any

A colour that signals meaning (error, warning, success, information) means the same thing on every screen. The error colour is kept for errors and destructive actions and is not reused as decoration.

Check: Across views and within one theme, collect the computed text, background and border colours of alerts, badges, tags and validation messages together with the status each one names (error, warning, success, information). Compare like with like (alert with alert, badge with badge): fail if the same status uses different colour values for the same part (text, background or border) in different places, or if one colour value is used for two different statuses. Report as a lead for a human any element in the error colour that signals neither an error nor a destructive action; a brand surface that happens to be red is not a failure.

Sources: https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ https://atlassian.design/foundations/color https://designsystem.digital.gov/design-tokens/color/overview/

### visual.related-items-closer: Put related items closer together than unrelated ones
medium | measure on the page | any / any

Space shows what belongs together: a label is nearer to its own field than to the field before it, a heading is nearer to the content it introduces than to the section above, and a button sits next to the thing it acts on. Gaps inside a group are smaller than gaps between groups.

Check: From bounding boxes at 1280px and at 390px: for every label and field pair, fail if the gap between the label and its own field is not smaller than the gap between the label and the previous field. For every heading inside content, fail if the space below it is larger than the space above it. For sets of cards, fields or buttons that form groups, fail if the gap between two groups is not larger than the gaps inside them. Report a button placed outside the container of the item it acts on as a lead for a human.

Sources: https://www.nngroup.com/articles/form-design-white-space/ https://www.nngroup.com/articles/gestalt-proximity/ https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/ https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview

### visual.few-type-styles: Use a small fixed set of text sizes and weights
low | measure on the page | any / any

Text sizes, weights and line heights come from one defined type scale, and text in the same role (page title, section heading, body, label, table cell, button) looks the same wherever it appears.

Check: At 1280px on two or three views, read the computed font-family, font-size, font-weight and line-height of all visible text and group it by role: h1, h2, h3, body paragraph, field label, button, table header, table cell, caption. Fail if one role shows more than one size or weight on like-for-like elements in the same state. Report the number of distinct sizes together with the population measured, and any size used by a single element, as leads. Sizes that change with the breakpoint, theme or script are not failures. Whether headings outrank body text is checked by content.visual-hierarchy-matches-importance.

Sources: https://design-system.service.gov.uk/styles/type-scale/ https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview https://web.dev/learn/design/typography

### visual.motion-short: Keep interface animation under half a second
low | measure on the page | any / any

Animations that answer an action (menus, dialogs, panels, state changes) last roughly 100 to 500 ms; longer ones feel like a delay.

Check: Open menus, dialogs, accordions, tabs and hover states, and read the duration plus delay of each running animation with document.getAnimations() or the computed transition and animation properties. Fail if an animation triggered by the person's action runs longer than 500 ms. Progress indicators, loading placeholders and media are exempt; where the product's documented design system sets a longer duration for a large full-screen transition, report it as a lead. Reduced-motion behaviour is judged by accessibility.respects-reduced-motion.

Sources: https://www.nngroup.com/articles/animation-duration/

### visual.same-height-in-a-row: Give controls that sit side by side the same height
low | measure on the page | any / any

Buttons, fields and selects placed in one row share one height, so the row reads as one line and its edges and labels line up.

Check: At 1280px, for each row that holds two or more controls (toolbars, filter bars, inline forms, dialog footers), read the rendered height of every button, text field and select in it with getBoundingClientRect(). Fail if the heights differ within one row. Controls whose content wraps onto a second line are exempt.

Sources: https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines

### visual.shared-edges-aligned: Line up the edges of elements that share a column
low | measure on the page | any / any

Blocks stacked in one column or container start on the same vertical line, and columns follow the page grid. Indentation is used only on purpose, to show that one item belongs under another.

Check: At 1280px, within each container read the left edge of the stacked blocks, fields, cards and buttons with getBoundingClientRect(): the start of the text for plain text, the border edge for boxes with a visible border or background. Fail if siblings in the same column start at positions that differ by less than the smallest step of the product's spacing scale, since that is a near miss and not an indent. A difference of a full step or more counts as deliberate indentation and passes. On right-to-left pages compare right edges. Centred sections and right-aligned number columns are exempt.

Sources: https://developer.apple.com/design/human-interface-guidelines/layout https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview https://atlassian.design/foundations/grid

### visual.spacing-from-one-scale: Take every gap and padding from one spacing scale
low | measure on the page | any / any

Margins, paddings and gaps come from one short list of values that step up from a base unit, and the same kind of component uses the same values everywhere. Which base unit a product uses does not matter; staying on its own scale does.

Check: At 1280px on two or three views, read the computed margin, padding and gap of the visible components. Take the expected scale from the product's documented tokens or spacing custom properties; where there are none, from the values used most often. Compare like with like: fail if the same kind of component in the same role (cards, form rows, buttons of one size, table cells) has different padding or gaps. Report values that sit off the scale or occur only once as leads, and state the population measured, for example 'eleven distinct gap values across 140 elements on the dashboard at 1280px'.

Sources: https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview https://atlassian.design/foundations/spacing https://designsystem.digital.gov/design-tokens/spacing-units/ https://developer.apple.com/design/human-interface-guidelines/layout
