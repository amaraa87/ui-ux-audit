# ui-ux-audit

A Claude Code skill that audits a website for UI and UX problems and writes a ranked, plain-English report:
each finding has a measured count or value, a rule id with a source link, and a concrete fix. Around it: a
harness to try it on any site, a review page to mark findings right or wrong, and a score that shows which
rules to improve.

## Use the skill in Claude Code

The skill folder is linked into Claude Code (`~/.claude/skills/ui-ux-audit -> skill/`). Ask in plain words:

```
audit https://example.com
check the UX of https://example.com/pricing on desktop and phone
why does https://example.com convert badly?
```

It opens the pages read-only (no form sends, no sign-ins), measures them at 1280 and 390 px, walks the rule
files and writes the report.

## Setup

Node 20 or later, then:

```bash
npm install
npx playwright install chromium   # optional: without it, the harness uses your installed Google Chrome
```

## Run the harness on other websites

```bash
npm run audit -- https://example.com https://example.com/contact
```

For each host: checks robots.txt, loads each page at 1280 and 390 px with 4 s between loads, and writes a new
folder per run, `runs/<host>/<run>/` (`<run>` is the date and time, such as `2026-12-06-2315`):

- `1280/*.json`, `390/*.json`: the measurements (type, colours, contrast, radii, buttons, tap targets, headings,
  labels, pictures, fixed bars, speed)
- `shots/*.png`: full-page screenshots (not committed)
- `findings.json` and `report.md`: the measured findings, each with an id such as `contrast:home`

The draft holds only what can be measured. For judgement findings (menu wording, the offer, trust), ask Claude
to "audit runs/<host>/<run> with the ui-ux-audit skill"; it adds `J01...` findings and re-renders the report.
A page that fails to load or returns an error is listed as not audited, never measured.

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

## Layout

```
skill/               the skill Claude Code loads
  SKILL.md           workflow, finding style, report
  references/        method.md and rules/*.md (one file per audit step)
  scripts/           collect.js (in-page measuring), audit-pages.mjs (runs it), build-rules.py
  data/rules.json    the rules source; npm run rules rebuilds references/rules/ from it
  evals/             five test prompts with graders, in the skill-creator format
harness/             audit, report, review page, score
runs/                one folder per site and run (date and time)
feedback.jsonl       your review marks
test/                collector test pages
```

## Known limits

Open accuracy problems seen in the seeded runs are listed in [BACKLOG.md](BACKLOG.md) as the first items for
the improvement loop.

- A fixed layer with `pointer-events: none` (a decorative gradient or watermark) still counts as covering the
  screen in the "fixed or sticky layer" finding; check the screenshot before marking it correct.
- Pages are measured as a first-time visitor sees them, consent and country pop-ups included; nothing is
  clicked away.

The rules are paraphrased from public usability research, WCAG 2.2 and design-system practice; each rule keeps
its source links.
