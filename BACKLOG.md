# Audit backlog

The original five seeded runs exposed false contrast flags on imagery, truncated example counts, misleading design-token counts, pluralization errors and missing visually hidden headings. The collector and draft now handle those cases. The saved captures remain a pre-change baseline.

## Remaining investigation

- **Complex paint.** Expand contrast fixtures for blend modes, overlapping layers and images within shadow roots. The collector defers recognized complex backgrounds to manual review and uses a simplified model for solid backgrounds.
- **Overlay obstruction.** The collector now measures what fixed and pinned layers cover on each screen (`layers`), what the first screen shows (`fold`) and whether a focused control is fully covered. Still open: a pinned full-screen story panel and a page built inside one fixed wrapper both read as covering the whole screen; layers that ignore the pointer, whether a covering layer can be closed and how large its close control is, and controls that a layer covers at every scroll offset.
- **Motion measurement.** The 13 motion rules are checked by hand or with a short script. Add a `motion` entry to the collector: running animations with duration, easing, repeat count and animated properties, and the transition settings of controls.
- **Motion rules left out.** Scroll speed or direction taken over by the page (public source on hand: NN/g on scrolljacking), tooltip delay (the W3C tooltip pattern is still a draft), opposite slide directions for forward and back, and equal-width digits for changing numbers (GOV.UK). Each needs a quote checked before it is added.
- **Hidden controls.** The keyboard pass reads whether a control is drawn from its own box. A link inside a 1 px clipped wrapper (a skip link that stays hidden) reads as drawn, and a control whose only content is absolutely positioned reads as not drawn.
- **Markers on screenshots.** Draw a numbered box on the screen file for each finding that has a selector, as dulguun.ai does on its captures. The collector knows each element's position, so this needs no model call.
- **Controls and label semantics.** The collector now saves the accessibility tree per page. Use it to draft the unnamed-control and label candidates in place of the DOM heuristic, or run axe-core in the collector and keep its rule ids.
- **Interaction states.** The collector opens no menu, tab or dialog, so every audit scripts those by hand. A small read-only helper (open a control, save before and after, report where focus went) would make them repeatable.
- **Web app eval.** The five eval cases are public home pages. Add one on an app screen that needs no sign-in, to exercise the app rules.
- **Yardstick sources.** `system.text-colours`, `system.radii` and `system.button-looks` in `harness/draft.mjs` rest on a single blog page. Replace it or drop the thresholds.
- **Precision over time.** Collect owner marks on freshly recorded runs and compare with a frozen baseline using the same tasks and scope. Track missed findings and unreviewed candidates alongside precision.
