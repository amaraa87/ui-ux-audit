# Backlog: first improvement-loop items

Problems in the measured findings, seen in the five seeded runs (2026-12-06) before any owner review. They are
known, not yet fixed, and are the first round of the loop in [IMPROVING.md](IMPROVING.md): fix the check, add a
test page, re-draft (`npm run report -- runs/*/*`) or re-audit, review, score.

1. **Contrast on photos and overlays is judged against the wrong background.** Text over an in-flow picture
   with an absolutely placed overlay, or over a `::before`/`::after` background, is compared with the colour of
   the box behind it. That gives impossible 1:1 results.
   Evidence: `runs/www.allbirds.com/2026-12-06-2240/report.md:8` (#212121 on #212121, "SIGN UP"),
   `runs/www.intrepidtravel.com/2026-12-06-2240/report.md:8` (#ffffff on #ffffff, a 72 px banner title).
   Code: `skill/scripts/collect.js:95-98` (`ground()` checks only `background-image` and absolutely placed
   media siblings).
2. **"and N more" counts from the cut list, not the total.** For example, 50 small tap targets are listed as
   3 plus "and 22 more", because the collector keeps 25.
   Evidence: `runs/www.gov.uk/2026-12-06-2241/report.md:9`. Code: `harness/draft.mjs:39` (`list()` uses
   `xs.length`), called with capped lists such as `targets.small`.
3. **The type and radius yardsticks count tokens that are not part of a scale.** Any custom property whose name
   looks like a font size or radius counts as "defined", so "the site's tokens define 1" or "4" is unreliable
   and can turn an in-range count into a finding.
   Evidence: `runs/www.gov.uk/2026-12-06-2241/report.md:20` (6 sizes, within the default of 6, flagged against
   4 tokens), `runs/www.intrepidtravel.com/2026-12-06-2240/report.md:26` and `:62`.
   Code: `harness/draft.mjs:125`, `harness/draft.mjs:159`, and token sorting in `skill/scripts/collect.js`
   (`visitRule`).
4. **Grammar in two titles.** Examples: "1 pieces of text under 12 px" and "2 link or buttons".
   Evidence: `runs/www.intrepidtravel.com/2026-12-06-2240/report.md:32`,
   `runs/www.allbirds.com/2026-12-06-2240/report.md:26`. Code: `harness/draft.mjs:135` and `:112`.
5. **A visually hidden h1 is not counted.** A main heading hidden for screen readers only (1 px, clipped) is
   dropped as invisible, so the page is reported as having no h1.
   Evidence: `runs/www.theguardian.com/2026-12-06-2240/report.md:32` ("0 main headings").
   Code: `skill/scripts/collect.js:36` (`visible()` drops boxes of 1 px or less) and `:222` (headings use
   `visible`).
