# Audit backlog

The original five seeded runs exposed false contrast flags on imagery, truncated example counts, misleading design-token counts, pluralization errors and missing visually hidden headings. The collector and draft now handle those cases. The saved captures remain a pre-change baseline.

## Remaining investigation

- **Complex paint.** Expand contrast fixtures for blend modes, overlapping layers and images within shadow roots. The collector defers recognized complex backgrounds to manual review and uses a simplified model for solid backgrounds.
- **Overlay obstruction.** Measure actual visibility and operability across scroll and focus states. The current draft uses visible box geometry as a review lead.
- **Controls and label semantics.** Consider a browser accessibility-tree capture when it can materially reduce false flags. Keep render and interaction checks for visible labels and focus.
- **Precision over time.** Collect owner marks on freshly recorded runs and compare with a frozen baseline using the same tasks and scope. Track missed findings and unreviewed candidates alongside precision.
