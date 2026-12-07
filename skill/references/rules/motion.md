# Motion and interaction feel: 13 rules

Read the contents list, then only the entries that fit the task: search this file for `### <id>`.

## Contents

- motion.no-reliance-on-hover-on-touch (medium): Do not rely on hover on touch screens
- motion.text-readable-on-see-through-surfaces (medium): Keep text readable on see-through bars and panels
- motion.closing-not-slower-than-opening (low): Close things at least as fast as they open
- motion.dialog-dims-page-behind (low): Dim the page behind a blocking dialog
- motion.entering-eases-out (low): Start entering motion fast and let it slow to a stop
- motion.frequent-controls-subtler (low): Keep motion lightest on the controls people use most
- motion.leaves-the-way-it-came (low): Send a panel out the way it came in
- motion.never-blocks-input (low): Let people act without waiting for an animation to finish
- motion.no-decorative-loops-beside-content (low): Keep looping decoration away from what people are reading
- motion.no-layout-property-animation (low): Move and resize with transform, not with width, height or offsets
- motion.popover-grows-from-trigger (low): Grow a menu or popover out of the control that opened it
- motion.response-starts-at-once (low): Start the response to a click or tap within a tenth of a second
- motion.scroll-reveal-not-on-main-text (low): Show main text at once when it scrolls into view

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. A check describes the whole test: on a live site run the read-only part and report the rest as not tested.

### motion.no-reliance-on-hover-on-touch: Do not rely on hover on touch screens
medium | measure on the page | any / any

A touch screen has no pointer to rest on a control, so whatever a mouse user gets by hovering (a sub-menu, the buttons on a card, a preview, an explanation) is also reachable by tapping or is simply visible. A tap does not leave a control stuck in its hover look.

Check: In a touch-emulated capture at 390px (the browser reports hover: none and pointer: coarse), list the elements whose :hover styles reveal something: a child that goes from hidden to shown, or text or controls that appear over a picture. Fail if what is revealed cannot be reached by a tap, by a control that is always visible, or on the linked page. Then tap two or three reversible controls (a tab, an accordion header, a menu button) and check afterwards whether the control still matches :hover and looks different from its resting state. Report a look that stays stuck as a lead, once per page and not per control; hover rules placed inside @media (hover: hover) pass this part. Not judged here: row actions in tables (app.row-and-bulk-actions-in-view), how hover content behaves for mouse and keyboard users (accessibility.hover-content-stays-and-closes), and tooltips that only repeat a visible label.

Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:hover

### motion.text-readable-on-see-through-surfaces: Keep text readable on see-through bars and panels
medium | measure on the page | any / any

Text and icons on a translucent or blurred surface (a sticky header, a floating toolbar, a glass-style card) stay easy to read whatever lies or scrolls behind it. The surface is opaque or blurred enough that what is underneath never shows through as clutter or eats the contrast.

Check: At 1280px and 390px, find fixed, sticky and overlaid surfaces that carry text or icons and whose computed background colour has an alpha below 1 or that use backdrop-filter. Scroll so that, in turn, the lightest, the darkest and the busiest content of the page (a photo, a dark band, dense text) sits behind each one, and take a screenshot each time. Fail if at any of these positions the text or icons on the surface fall below the contrast required by accessibility.text-contrast-sufficient, measured against the pixels actually behind them in the screenshot. Also fail if text underneath stays legible through the surface and runs into the surface's own text. A fully opaque surface is not judged here; what a fixed bar covers is judged by mobile.fixed-bars-leave-room.

Sources: https://www.nngroup.com/articles/glassmorphism/

### motion.closing-not-slower-than-opening: Close things at least as fast as they open
low | measure on the page | any / any

A menu, dialog, drawer or tooltip takes no longer to go away than it took to appear; the way out can be the quicker of the two.

Check: Open and close each menu, dropdown, dialog, drawer, accordion and tooltip. For both directions read the duration of the animations on the part that moves, from document.getAnimations() or the computed transition and animation properties. Fail if closing runs longer than opening. Equal durations pass, and so does a part that closes with no animation. A pause before a hover menu or tooltip starts to close is not part of the animation; it is judged by accessibility.hover-content-stays-and-closes. The durations themselves are judged by visual.motion-short.

Sources: https://www.nngroup.com/articles/animation-duration/

### motion.dialog-dims-page-behind: Dim the page behind a blocking dialog
low | measure on the page | any / any

When a dialog blocks the page, the page behind it is visibly dimmed or blurred, so it is plain which layer is on top and that the rest cannot be used until the dialog is closed.

Check: Open each dialog that blocks the page (aria-modal="true", a dialog element opened as modal, or any pop-up that stops clicks on the page behind it). Compare a screenshot taken just before with one taken while it is open. Fail if the page outside the dialog looks the same in both: no darker or lighter layer, no blur, no ::backdrop with a visible fill. A dialog or sheet that fills the whole viewport is exempt, and so are menus, popovers, tooltips and side panels that leave the page usable. Whether a blocking dialog is justified at all is judged by app.blocking-dialog-only-when-needed, its role and focus handling by accessibility.controls-built-as-what-they-are, and closing it on a phone by mobile.overlays-easy-to-close.

Sources: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/

### motion.entering-eases-out: Start entering motion fast and let it slow to a stop
low | measure on the page | any / any

A part that slides, grows or moves into place after an action starts at full speed and slows down as it arrives (ease-out). It does not start slowly and then speed up, or travel at one constant speed; a slow start reads as a late response.

Check: Open menus, dialogs, drawers, accordions, tabs and tooltips. For each part that moves or changes size as it appears, read the computed transition-timing-function or animation-timing-function, or the easing on the keyframes of its entry in document.getAnimations(). Fail if it is ease-in, the keyword linear, or a custom curve of the same shape (slow start, no slow-down at the end). ease, ease-out, ease-in-out and a multi-stop linear() curve that imitates a spring pass. Exempt: parts that are leaving the screen, where speeding up is accepted; steady motion such as spinners, progress bars and tickers; fades and colour changes that move nothing. Movement drawn by script that getAnimations() does not list is reported as 'not measured'. How long the motion lasts is judged by visual.motion-short.

Sources: https://web.dev/articles/the-basics-of-easing

### motion.frequent-controls-subtler: Keep motion lightest on the controls people use most
low | measure on the page | any / any

The more often a control is used in one visit (tabs, list rows, pagination, sort and filter switches), the shorter and quieter its animation is. Larger movement is kept for things opened now and then, such as a dialog.

Check: Pick the controls a person works repeatedly on the page: tabs and segmented switches, rows and cards in a list (hover), pagination, sort and filter toggles, arrow-key movement through a menu. Read the duration of each one's animation and whether it moves or resizes anything, then do the same for the site's occasional surfaces (a dialog, a drawer, a full-screen menu). Fail if a repeated control animates for longer than those occasional surfaces do. Report as a lead when sweeping the pointer over a list makes each row or card move, grow or lift instead of only changing colour. Where the page has no occasional surface to compare with, report 'not compared'. Absolute durations are judged by visual.motion-short, and the look of hover and pressed states by visual.control-states-visible-and-same.

Sources: https://www.nngroup.com/articles/animation-duration/

### motion.leaves-the-way-it-came: Send a panel out the way it came in
low | measure on the page | any / any

A drawer, sheet, side panel or message that slides in from one edge leaves towards that same edge. The way it arrived tells people where it went and how to send it away; a different exit can blur that.

Check: At 1280px and 390px, open and close each surface that moves into view: the mobile menu, drawers, bottom sheets, side panels, messages that close themselves. While it opens and while it closes, sample its bounding box or read the transform keyframes from document.getAnimations(), and note the edge it enters from and the edge it leaves to. Report as a lead, not a failure, when the two differ, for example a menu that slides in from the left and drops out through the bottom edge: the source says the direction of motion signals how a surface can be dismissed, and does not rule on exit edges. Surfaces that only fade or scale in place are exempt, and so is one that is replaced by a new page. Length is judged by visual.motion-short and behaviour under the reduce-motion setting by accessibility.respects-reduced-motion.

Sources: https://www.nngroup.com/articles/animation-purpose-ux/

### motion.never-blocks-input: Let people act without waiting for an animation to finish
low | measure on the page | any / any

Anything visible can be clicked, tapped or typed into straight away, and a second action made while something is still moving takes effect at once. Motion never makes a person wait before they can carry on.

Check: Open each reversible control (menu, dialog, accordion, tab, carousel arrow). While its entry still shows in document.getAnimations(), check the controls inside it: computed pointer-events is not none, document.elementFromPoint() at the control's centre returns the control or something inside it and not an overlay, and it is not disabled or inert. Then trigger the same control twice in quick succession (open then close, next then previous) and check that the page ends in the state of the last action. Fail if a visible control cannot be used until the motion ends, if the second action is ignored or queued behind the first, or if a staged entrance, on load or after an action, keeps a view's main button or links hidden after the rest of the view has appeared. Exempt: a button disabled while its own request is being sent, and real loading states, which are judged by app.progress-for-long-waits and checkout-inquiry.feedback-after-main-button. Do not double-click anything that submits or changes data.

Sources: https://developer.wordpress.org/block-editor/explanations/user-interface/animation/ https://atlassian.design/foundations/motion

### motion.no-decorative-loops-beside-content: Keep looping decoration away from what people are reading
low | measure on the page | any / any

Motion that starts by itself tells the visitor something: a part is loading, has changed or needs a response. Decoration that keeps moving beside text, a form or a product list says nothing and pulls the eye off the content.

Check: Load each page at 1280px and 390px and leave it untouched. List the entries of document.getAnimations() that repeat without end (iterations is Infinity) and anything else that keeps moving, such as animated pictures. For each one, name what it tells the visitor. Fail if a looping animation that signals nothing (not loading, progress, live status or a new item) sits inside or right beside main text, a form or a list the visitor is working through. Report as a lead when several unrelated parts animate at the same moment on load. Exempt: loading indicators and placeholders (app.page-load-shows-content-outline), rotating banners (home.carousel-rotation-pace) and video. Whether a loop can be paused is judged by accessibility.moving-content-can-be-paused; this rule asks whether it should be there at all.

Sources: https://www.nngroup.com/articles/animation-purpose-ux/

### motion.no-layout-property-animation: Move and resize with transform, not with width, height or offsets
low | measure on the page | any / any

Animated movement, growing and shrinking are done with transform and opacity. Animating width, height, top, left, margin or padding makes the browser work out the layout again on every frame, which can stutter on slower phones and pushes the content around it.

Check: Open menus, drawers, tabs and accordions, and hover cards and buttons. While each animation runs, list what is being animated: transitionProperty on the transition entries of document.getAnimations(), and the property names in effect.getKeyframes() on the others. Fail if width, height, top, right, bottom, left, inset, margin or padding is among them, including the per-side and min- and max- forms (margin-left or marginLeft, max-height or maxHeight). A computed transition-property of all is where this usually comes from: it is a fail only when one of those properties really changes between the two states; otherwise note it as a lead. Exempt: an accordion or 'show more' panel that animates its own height, because the content below has to move with it. Colour, background and shadow changes are not judged here. Stutter itself needs a recording on a real device, so report what is animated, not how smooth it looked.

Sources: https://web.dev/articles/animations-and-performance

### motion.popover-grows-from-trigger: Grow a menu or popover out of the control that opened it
low | measure on the page | any / any

A menu, popover or tooltip that grows as it opens grows out of the button or link that opened it, so it is clear where it came from. One that swells from its own centre loses that link.

Check: Open each menu, dropdown, popover and tooltip that is attached to a trigger. Where the opening animation changes scale (a scale or transform entry in effect.getKeyframes() from document.getAnimations(), or a transition on transform), read the computed transform-origin of the element that scales, which may be a wrapper inside the positioned panel; it is given in pixels from that element's top left corner. Compare it with where the trigger sits against the panel. Report as a lead, not a failure, when the origin is the centre (half the width and half the height) while the trigger sits at one of its edges or corners, for example a dropdown hanging below its button that grows from its middle: the source gives growing from the trigger as an example of good practice, not as a requirement. Exempt: panels that only fade or slide, and dialogs centred in the window, which are not attached to a trigger. Duration is judged by visual.motion-short.

Sources: https://developer.wordpress.org/block-editor/explanations/user-interface/animation/

### motion.response-starts-at-once: Start the response to a click or tap within a tenth of a second
low | measure on the page | any / any

When someone clicks, taps or presses a key on a control, the first visible change (a pressed look, a panel starting to open, a tab switching) begins within about 0.1 second. A change that starts later no longer reads as caused by the action.

Check: For one instance of each kind of control that changes the page without loading a new one (button, tab, accordion header, menu button, switch), force the :active state in the developer tools and open the control if it is reversible. Read the delay of every animation this starts, on the control and on the part it reveals, with document.getAnimations() or the computed transition-delay and animation-delay. Fail if the change that answers the click, tap or key press is held back by a declared delay of more than 100 ms. Where the tools can time it, also record the gap between the press and the first changed frame and report a gap over 100 ms as a lead, because the auditor's machine affects it. This counts the time until the response starts, not how long it runs: length is judged by visual.motion-short. Later items of a list that appear one after another are exempt as long as the first one starts in time. Not judged here: content opened by hover (navigation.hover-menu-delay), whether a pressed look exists at all (visual.control-states-visible-and-same), and the busy sign after a form's main button (checkout-inquiry.feedback-after-main-button).

Sources: https://www.nngroup.com/articles/animation-usability/

### motion.scroll-reveal-not-on-main-text: Show main text at once when it scrolls into view
low | measure on the page | any / any

Headings, body text and prices are readable the moment they scroll into view. Effects that fade or slide content in on scroll are kept for supporting pictures and decoration; on text they make every section feel as if it is still loading.

Check: Before scrolling, read the computed opacity, visibility and transform of headings, paragraphs and prices below the first screen, and of every wrapper around them, since the effect is usually set on a section and opacity is not inherited: text that sits at opacity 0 or shifted out of place until it is scrolled to is a scroll-triggered reveal. Then scroll the page at 1280px and 390px, slowly and in large jumps, and compare with the full-page screenshot. Fail if headings, body text or prices start hidden and animate in when scrolled to, or are blank in the screenshot. In the finding, say whether the effect plays again each time the block comes back into view; the same source asks for it to play only once. Exempt: supporting images, illustrations and decoration, pictures that load late, and a single entrance in the first screen at page load. Controls held back by an entrance are judged by motion.never-blocks-input, behaviour under the reduce-motion setting by accessibility.respects-reduced-motion, and the length of each effect by visual.motion-short.

Sources: https://www.nngroup.com/articles/scroll-animations/
