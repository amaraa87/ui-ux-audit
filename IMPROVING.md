# Improving the audit

## What "training" means here

Claude models cannot be fine-tuned from this project. "Training" means improving what the skill gives Claude:
the rules, the method, the instructions in SKILL.md and the measuring checks, using your marks as the data.
A change counts as better when the same sites score higher than before.

## The loop

1. **Run**: `npm run audit -- <url>` (or rerun the five seeded sites), then ask Claude to audit the run folder
   with the skill so judgement findings are added.
2. **Review**: `npm run review`. Mark each finding Correct or Wrong, with a note on why, and add what was Missed.
3. **Score**: `npm run score`. Start with the rules that are wrong most often and the missed list.
4. **Change**: fix the cause, not the one site. A wrong measured finding usually means a check in
   `harness/draft.mjs` or `skill/scripts/collect.js` is too loose (add a test page in `test/fixtures/`). A wrong
   judgement finding means the rule text or `skill/references/method.md` needs a clearer line. A missed finding
   means a rule is missing or the method skips a step.
5. **Re-run**: after a change to `harness/draft.mjs`, `npm run report -- runs/*/*` re-drafts each run in place
   from its saved data, with no page loads. Marks still match because ids are `<check>:<page>`, and marks on
   findings that are gone drop out of the score. After a change to the collector, run `npm run audit` again. That
   makes a new run folder, which needs its own review.
   Then open `npm run review` and mark the new findings that have no mark yet (a re-draft can add some; a new
   run has none). Score again and compare the precision-per-run rows (old run against new run). The per-rule table adds up
   every run, old ones included.

For the skill's instructions and description, the five cases in `skill/evals/` follow the skill-creator format.
The path that works: ask Claude to "improve the ui-ux-audit skill with skill-creator using its evals". It runs
each case with the skill and without it (or with the old version), grades the graders, and opens a viewer to
compare. Turn repeated review notes into new graders there.

`claude plugin eval` (checked on Claude Code 2.1.337) finds and parses these cases from `skill/`, but it expects
a plugin. It may not load a bare skill folder like this one as the skill under test, and that was not
confirmed with a paid run, so use the skill-creator path until someone checks it.

## How to add a rule

1. Add an entry to `skill/data/rules.json`: `id` (`own.<area>.<short-name>`), `area` (one of the areas in
   `skill/scripts/build-rules.py`), `title.en`, `rule` (what good looks like, in your own words), `detect.from`
   (`dom` to measure, `spec` to read the content, `human` to judge) and `detect.how` (the pass/fail check),
   `applies_to`, `pages`, `severity` and `sources` (links).
2. `npm run rules` to rebuild `skill/references/rules/`.
3. If it can be measured, add a check to `CHECKS` in `harness/draft.mjs` and a test page for it, then `npm test`.
4. Commit, re-run, review, score.
