# ui-ux-audit

An agent skill for auditing the usability, visual design, responsive layout and accessibility of websites and web apps. It follows the visitor’s task and produces ranked findings with evidence, user impact, a source and a fix to verify. The repository includes a Playwright collector with a keyboard pass, a library of about 400 sourced rules, a review page and precision scoring.

## Use the skill

Open [skill/SKILL.md](skill/SKILL.md) or load the skill from your agent’s skill directory. This workspace’s Claude Code install links to the repository’s skill folder. Try one of these requests.

```
Audit https://example.com/pricing for someone comparing plans on a phone.
Review the checkout steps I can reach without submitting an order.
Use this saved audit run to review the homepage for a keyboard-only visitor.
```

For live pages, the audit opens the site in read-only mode, collects evidence and verifies the relevant interaction states. Saved runs, screenshots and source code support a review within the scope of the artifacts supplied.

## Setup

Node 20 or later, then:

```bash
npm install
npx playwright install chromium   # optional: without it, the harness uses your installed Google Chrome
```

## Run the harness on other websites

```bash
npm run audit -- https://example.com https://example.com/contact
npm run audit -- https://example.com --discover 5 --widths 1280,768,390   # plus up to five linked pages, tablet width too
```

For each host: checks robots.txt, loads each page at 1280 and 390 px with 4 s between loads, and writes a new
folder per run, `runs/<host>/<run>/` (`<run>` is the date and time, such as `2026-12-06-2315`):

- `1280/*.json`, `390/*.json`: the measurements (type, colours, contrast, radii, buttons, tap targets, headings,
  labels, pictures, fixed bars, speed), `fold` (heading, price and buttons on the first screen), `layers` (what
  fixed and pinned layers cover on each screen) and `keyboard`, what took focus on each Tab press
- `1280/*.aria.yml`, `390/*.aria.yml`: the accessibility tree, to check names, roles, headings and landmarks
- `shots/*.png` (not committed): the first screen before scrolling (`-fold`), the full page, and one file per
  screen (`-s01` and up), each starting where the band left clear by fixed layers ended on the one before
- `findings.json` and `report.md`: capture coverage and automated candidates with stable ids such as `contrast:home`

For an expert review, ask the agent to audit the saved run with the skill. Confirmed findings go under Top fixes, with other leads under Candidates to verify. The report records failures and missing captures per viewport and still uses the available measurements. Add reviewed findings and coverage using the [saved run format](skill/references/method.md#6-reviewable-runs).

`npm run report -- runs/<host>/<run>` re-drafts a run from its saved measurements without loading the site,
so you can re-score old runs after changing a check.

## Review

```bash
npm run review
```

This opens a local page (http://127.0.0.1:4178). For each finding, press **Correct** or **Wrong** and add a note
on why. Under **Missed**, write anything the audit should have found. Every mark is saved to `feedback.jsonl`
right away; marking a finding again replaces the earlier mark.

## Score

```bash
npm run score
```

Prints precision per rule (correct / (correct + wrong)), the rules that are wrong most often with your notes,
precision per run, and the missed list. Marks on findings a run no longer produces (after a check was fixed
and the run re-drafted) are left out, so a fix shows up as better precision. Those lines are what to fix next: see [IMPROVING.md](IMPROVING.md).

## Tests

`npm test` checks the robots, feedback and score logic, runs the harness and the review page against a local
test server, and runs the collector on the pages in `test/fixtures/` so known bugs stay fixed. It opens no
outside site.

On GitHub (`.github/workflows/`), every push runs the tests and a gitleaks scan of the pushed commits for secrets; the
whole history is scanned weekly. CodeQL scans `main` and pull requests. Dependabot opens one pull request a month per
ecosystem for outdated packages and actions.

## Layout

```
skill/               the skill Claude Code loads
  SKILL.md           workflow, finding style, report
  references/        method.md and rules/*.md (one file per audit step, built from data/rules.json)
  scripts/           collect.js (in-page measuring), audit-pages.mjs (runs it, screenshots, keyboard pass), build-rules.py
  data/rules.json    the rules source; npm run rules rebuilds references/rules/ from it
  evals/             five test prompts with graders, in the skill-creator format
harness/             audit, report, review page, score
runs/                one folder per site and run (date and time)
feedback.jsonl       your review marks
test/                collector test pages
```

## Capture limits

- Phone and tablet widths (up to 1024 px) use Chromium touch emulation. Use the target device or browser to verify platform-specific behavior.
- The collector loads, scrolls and presses Tab. It opens no menu, tab or dialog: sample interaction states separately when the task depends on them.
- A consent banner or dialog that opens on a first visit is captured as it is and reported once (`fold.overlay`). The page behind it is measured only in a second capture with `--press <selector>`, which clicks the control you name that declines or closes it. A page that scrolls inside a box is measured for its first screen only (`meta.scroller`).
- The keyboard pass reports whether a control's look changed with focus, not whether the change is easy to see, and it misses an indicator drawn on a neighbouring element. Treat its entries as leads.
- The contrast check handles common solid backgrounds. Inspect media, gradients, generated layers and other complex backgrounds in the rendered UI.
- The layer measurement hit-tests points, so it misses a layer that ignores the pointer, and it counts a row as covered only when layers take most of its width.
- The checked-in runs come from the original collector, so they have no keyboard pass, accessibility tree, per-screen shots, first-screen or layer data. A fresh capture is needed to apply measurement changes.
- The rule library combines standards with research and design heuristics. The [audit method](skill/references/method.md) explains the evidence each kind of claim requires.
