# Audit method

## 1. Walk the task

Frame a goal with a clear outcome, for example, “Find a compatible size and learn whether it can be returned” or “Find Tuesday's opening hours using the keyboard.” Identify the entry point, the audience or access need where known, and the stopping point. Mark inferred goals as assumptions. Follow the steps a visitor can actually take and capture each important decision. If the visitor reaches another surface, record where the handoff occurs and what context carries over. Adapted from the [GOV.UK guide to task design](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing).

For each selected task, choose the states that can change the outcome.

- **Arrival and orientation.** Check the first view, visible next action and labels. Open and close a menu or dialog, then check where focus returns.
- **Decision and action.** Follow a result to its detail, compare alternatives, or complete a step up to the authorized boundary. Check whether the UI communicates selection, progress, disabled reasons and completion.
- **Recovery.** Try a safe empty or no-match case where available. Check clearing a filter, using Back, or closing a drawer. In an authorized test environment, check invalid input, retry and whether a correct entry survives an error. Capture before and after if the transition matters.
- **Responsive and inclusive operation.** Check pointer and keyboard use on the main path. For layout concerns, compare widths either side of the affected breakpoint. Consider longer content or another supported locale, text resizing, reduced motion and touch where they affect the task. Use an actual browser or device where the issue depends on its behavior.

At each step ask the same three questions: would a first-time visitor know what to do, would they notice the control that does it, and would they see that it worked? A “no” is a candidate finding. Walk the narrow viewport as its own pass over the task, because many problems appear only on a small touch screen.

Use a fresh session for entry behavior when practical. Record overlays and location prompts as observed, and describe any state change used to get past them. The collector saves the first screen before it scrolls (`-fold.png`): use it for first impressions and first-visit overlays. It then scrolls, warms lazy media, takes the DOM snapshot and saves the full page plus one file per screen (`-s01.png` and up) with fixed bars where a visitor sees them. Read the per-screen files, since a full-page image of a long page is scaled down too far to read. Each screen starts where the band left clear by fixed layers ended on the one before, so text that passes under a pinned bar or picture is readable in one of them. The collector loads, scrolls and presses Tab. Open menus, tabs and dialogs yourself with a browser tool or a short script (load Playwright the way the `load` function in `audit-pages.mjs` does, since the package may not resolve from your working folder), and keep a note of what you operated and what happened: it is the evidence behind each Passed line. A failed load or interstitial limits the sampled experience. Record the requested URL and where the browser landed.

A heuristic walk-through supports issue discovery. Evidence about prevalence, comprehension across the audience, or conversion comes from appropriate analytics, user research or experiments. [Nielsen's usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), [GOV.UK usability benchmarking](https://www.gov.uk/service-manual/measuring-success/usability-benchmarking-a-website-or-whole-service).

## 2. Choose checks

Use the table as a routing index and read matching rule entries. Each rule file opens with a contents list of ids and titles. Read that list, then only the entries that fit the task and the site type on the entry's “fits” line (any, shop, service, tour, restaurant or app). Escalate from quick review to broader sampling only as the scope requires. The rule library contains candidate checks and domain-specific heuristics. Treat each rule's severity as a starting point, verify the evidence and use the applicable primary standard for conformance claims.

A check describes the complete test, sometimes including a submission. On a live site run its read-only part and list the rest under Not tested. Most rules come from research on shops and service sites. One can still inform another kind of site: say so when you apply it outside its fit. When no rule fits, report the finding as reviewer judgement and name the heuristic or standard it rests on.

| Surface or question | Inspect | Reference |
|---|---|---|
| Home, landing page, navigation | Offer and next action clarity, information scent, current location, menus, Back, breadcrumbs | [Navigation](rules/navigation.md), [Trust and content](rules/trust-content.md) |
| Catalog, results, tables and filters | Scan and compare, labels and units, filter/sort state, no results, pagination and returning from a detail | [Lists](rules/lists.md) |
| Detail, pricing, product or service | Decision information near the action, total price or conditions, variants, images and policies | [Detail](rules/detail.md) |
| Forms and errors | Visible labels and accessible names, field purpose, required cues, validation and recovery | [Forms](rules/forms.md) |
| Account, booking and checkout | Entry choices, cost and commitment, state persistence, validation, cancellation and recovery | [Checkout](rules/checkout.md) |
| Search | Find and operate search, query feedback, relevant results, no results and recovery | [Search](rules/search.md) |
| Web app screens: dashboards, tables, settings, signed-in tools | Loading, empty, error and success states, feedback after an action, destructive actions, unsaved work | [Web apps](rules/app.md) |
| Responsive layout | Reflow, target size and spacing, viewport overlays, focus and essential controls | [Mobile](rules/mobile.md) |
| Accessibility | Keyboard operation, focus, semantics, names, contrast, resize/reflow, motion, assistive technology | [Accessibility](rules/accessibility.md) |
| Trust and content | Decision-critical language, fees and policies, contact information and credible evidence | [Trust and content](rules/trust-content.md) |
| Visual design | Hierarchy, alignment, grouping, type, color, spacing and consistent components | [Visual design](rules/visual.md), [Visual consistency](#3-visual-consistency) |
| Motion and interaction feel | Whether motion has a job, easing and what is animated, response to a press, hover on touch screens, see-through bars and layer cues | [Motion](rules/motion.md) |
| Speed and stability | Load samples, post-load or interaction behavior and real-user context | [Performance](rules/performance.md) |

## 3. Visual consistency

Start with role and state. Compare primary actions with primary actions, body copy with body copy, and default, selected, disabled or destructive states with their equivalents. Check whether proximity and alignment group related content, whitespace separates unrelated sections, and visual hierarchy leads to the next decision. Inspect at least one concrete example and its consequence before recommending consolidation.

Use a documented design system, canonical styles or component variants to establish expected values. Verify the theme, viewport, semantic role and resolved value. The collector's CSS custom-property inventory can contain aliases, component overrides and unused declarations, and can miss stylesheets. A property-name count provides leads about where to inspect. Type size, line length and spacing defaults are review prompts. Different roles, themes and scripts can need different values. [USWDS typesetting tokens](https://designsystem.digital.gov/design-tokens/typesetting/font-size/).

If the user requests counts, state the measured population and state, for example “Nine computed font sizes across visible text elements on the pricing page at 1280 CSS px.” Call out differences that appear within the same role or impair hierarchy. Preserve purposeful variation and working components.

## 4. Evidence checks

- **Accessibility.** Treat DOM measurements and static checks as a first review. Verify accessible names, roles, headings and landmarks in the accessibility tree when the claim depends on it. The collector saves it as `<width>/<slug>.aria.yml`, where a control without a name shows as a bare `- button` or `- link`. A visible label and an accessible name answer different questions. A single h1 is an outline convention.
- **First screen and pinned layers.** `fold` is read as the page loads, before anything scrolls: for the main heading and for the first amount of money after it, whether it is `shown`, `below` the screen or `covered` by a fixed or sticky layer (`by`), and which buttons outside the site header are drawn. `fold.overlay` names a layer that is open over the page as it loads, with the share of the screen it takes, whether it is a dialog or reads as a consent banner, and `locked` when the page cannot scroll while it is open; a heading, layer or tab stop that it accounts for carries `overlay: true`, and the draft reports those once, with the overlay. Check that the amount is the item's price before using it. `layers.screens` has one entry per screen file: its scroll offset, the layers over it with the rows they cover, and `clear`, the tallest band no layer covers. `late` marks a fixed layer that was not there at load, such as a promotion that shows on scroll. `layers.tightest` is the screen with the least room, and `complete: false` means the screen files stop before the end of a very long page. The rows come from hit-testing points every 4 px, so a pinned box counts only for the part it paints, and a layer that ignores the pointer is not seen. These are leads about where to look: open the named screen file, see what the layers hide there, and check whether the visitor can close them.
- **What opens on a first visit.** A capture taken with a consent banner, region chooser or newsletter dialog open describes what a first-time visitor gets, and only that. Some of these stop the page scrolling, and then nothing below the first screen is measured; the report says so under Not tested. To measure the page behind the layer, capture again into another folder with `--press` and the selector of the control that declines or closes it (a text selector such as `text=No, thank you` works, also inside a frame). The collector presses it once per page, records it in `meta.pressed` (`done: false` with `why` where the control was not on the page, as on later pages once the choice is stored, or the click failed), and does not press a control whose own name reads as accepting ("Accept all", "I agree"). That guard knows common wording in a few languages and no more: you name the control, so read its label first. Report both states: the layer itself from the first capture, the page from the second. `meta.scroller` names the box a page scrolls inside when the page itself does not scroll, as in an app shell: screen files and layers then cover the first screen only, so scroll that box yourself.
- **Pictures of a screen.** A screenshot shows one state at one size. Read a tall one in pieces cut by `scripts/tile-image.mjs`, at its own resolution. Compare text sizes or weights only by measuring letter heights in pixels on such a piece: uppercase regular text looks larger than mixed-case light text that is in fact bigger. Without a measurement, describe the look and mark the comparison as unverified. A bar that crosses content in a stitched capture can be a fixed bar caught mid-scroll: report where it rests as needs verification.
- **Keyboard.** The collector's `keyboard` entry lists what took focus on each Tab press from the top of the page. Per stop, `indicator` says whether the control's look changed with focus (null for a frame, which draws its focus ring inside itself), `hidden` whether focus landed on something that is not drawn (a closed menu or drawer; `why` says how), and `coveredBy` names a fixed or sticky layer over its centre (`coveredAll` when the layer is over every corner too, so nothing of the control shows). A stop that reads as hidden or covered is read again a quarter of a second later, so a control that slides into view, or a layer that moves off it, is not counted. `wrapped` means the pass reached the end of the page, `stuck` names where focus stopped moving, and `skipLink` reports an in-page link among the first stops. These are leads. A changed look can still be too faint to see, and an indicator drawn on a neighbouring element is missed, so Tab to the control and look before confirming. The pass never activates anything: try Tab and Shift+Tab in the actual task, operate widgets with their expected keys, and check dismissal and focus return yourself. Report wider screen-reader or conformance coverage only when performed. [WAI evaluation](https://www.w3.org/WAI/test-evaluate/), [focus not obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html), [modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
- **Contrast.** Confirm the effective foreground and background in the affected state. WCAG 2.2 AA generally requires 4.5:1 for text and 3:1 for large text (24 CSS px or about 18.67 CSS px bold). Check exemptions and use the separate non-text criterion for essential UI graphics or boundaries. Photos, gradients, overlays and other complex paint require manual verification at the relevant crop: the collector counts them under `unknownContrast` and lists examples in `textOnImage`, so `lowContrast: 0` covers solid backgrounds only. Where the site follows the device's dark setting (`meta.darkSchemeRule`) and the task includes it, capture again with `--scheme dark` and compare. Preserve precision near thresholds. [Text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- **Targets and reflow.** For WCAG 2.2 AA target size, verify the actual pointer target at 24 × 24 CSS px or check the spacing and other exceptions in 2.5.8. The 44 × 44 CSS px enhanced criterion is AAA and can serve as an ergonomic review prompt. For reflow of vertically scrolling content, test at a 320 CSS px equivalent and verify loss of content or functionality and the exceptions for essential two-dimensional content. Horizontal overflow at a sampled width is a lead. [Target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [enhanced target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html), [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).
- **Performance.** The collector samples Chromium LCP and load-window CLS before scrolling, without CPU or network throttling. State the conditions and repeat where timing affects priority. Real-user Core Web Vitals use the 75th percentile for LCP, INP and CLS across visits, segmented by device. Cite page- or origin-level field data as such when available. A load-only sample cannot measure INP or capture the full lifetime of CLS. Emulation is a reproducible setup for a browser, viewport and input profile. [Web Vitals](https://web.dev/articles/vitals), [CLS](https://web.dev/articles/cls), [Playwright emulation](https://playwright.dev/docs/emulation).

## 5. Report

Start with the scope and the highest-impact change. For each confirmed finding explain the evidence, effect and fix. Use numbers when they clarify scale and identify the denominator or sample. One reproducible observation is enough to report a specific issue. Preserve uncertainty about its reach.

Report what this audit observed. Give no generic advice about pages, widths or states that were not sampled, and do not recommend adding something the page already has. Word each finding neutrally: what the visitor runs into, what it costs them, and the change that fixes it.

| Severity | Use when |
|---|---|
| High | The confirmed issue blocks an important task or essential content for the affected user, causes a consequential error, or has no reasonable recovery. |
| Medium | It adds meaningful effort, ambiguity or risk and the visitor can still progress. |
| Low | The effect is limited or mostly a consistency or polish problem. |

Severity is harm to the visitor who meets the problem. Effort to fix is a separate note, useful only for ordering the work. Within severity, prioritize the issue closest to the user's goal and consider how widely it was observed and whether it recurs. Distinguish observed reach from inferred frequency. Mark confidence independently as confirmed, likely or needs verification. Confidence rates the observation: a confirmed observation can carry an effect on sign-ups or sales that is still a hypothesis, and the impact line says so. Adapted from [Nielsen's severity framework](https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/).

Use a shape like this, scaled to the request. When the user asks for a short list, keep the scope line, then per finding the severity and confidence, what was observed and where, and the fix. Move steps, evidence files, rule ids and sources into a collapsed block, and keep one Keep line and one Not tested line. Passed lines can go in the collapsed block too.

> **High · Confirmed · Menu blocks keyboard access to product categories**
>
> **Where** /shop, 390 × 844 CSS px in Chromium, menu open.
>
> **Reproduce** Tab to “Menu”, open with Enter, then press Tab.
>
> **Observed** Focus moves to the search control behind the drawer. The four visible category links are skipped. See menu-open-focus.png.
>
> **Impact** A keyboard visitor cannot reach the category they came to browse from the open menu.
>
> **Fix and verify** Put the category links in the active tab sequence. Recheck Tab and Shift+Tab, Escape and focus return to “Menu”.
>
> **Basis** `accessibility.keyboard-works-with-visible-focus` · [WAI modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

The basis is the rule id from the rule file plus one source link that supports the claim. A WCAG criterion is written as `wcag-2.4.11`. A finding with no fitting rule says “reviewer judgement” and names what it rests on.

Include a short **Keep** note when evidence shows a pattern helps. Under **Passed**, record the specific behavior and scope, such as “At 390 × 844, Escape closed the filter dialog and returned focus to Filters.” Under **Not tested**, name important skipped, unavailable or unmeasurable steps. Use **Not applicable** when a relevant feature is absent and the distinction helps explain scope. Use the user's language, including a short Mongolian summary in Cyrillic when requested.

## 6. Reviewable runs

From the repository root, `npm run audit -- <url> [more urls]` captures pages in `runs/<host>/<run>/` and creates `findings.json` plus a Markdown draft. Use the actual repo path if the skill directory is symlinked. Use standalone capture for a one-off audit.

In `findings.json`, add reviewed findings under `findings` using ids such as `J01` and `"origin": "judgement"`. Include `page` (the capture slug), `severity`, `category`, `rule`, `source`, `title`, `where`, `evidence`, `fix`, `confidence`, and where available `steps`, `impact`, `verify` and `shots` (relative file paths). Choose the source that directly supports the claim. Add audit context and specific passes and gaps as string arrays in `review.scope`, `review.passed` and `review.notTested`. To capture a useful pattern in the saved report, add it to `review.keep`.

When an earlier run of the same site exists, recheck its confirmed findings and say which are fixed, which remain and which were not retested.

Run `npm run report -- runs/<host>/<run>` to regenerate the draft offline. `npm run review` records reviewer feedback on findings, and `npm run score` reports precision among reviewed candidates.
