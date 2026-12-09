# Improving the audit

## What "training" means here

Use review marks to improve the rules, workflow and measuring checks. Compare the same tasks and captures where
possible. Track precision alongside the number of reviewed candidates and known misses. These measures help
identify when reducing noise also removes useful findings.

## The loop

1. **Run.** Use `npm run audit -- <url>`, then ask the agent to audit the saved run with the skill. Record the task
   and scope with any manual findings.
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

For the skill's instructions and description, the five live cases in `skill/evals/` follow the skill-creator format.
The path that works: ask Claude to "improve the ui-ux-audit skill with skill-creator using its evals". It runs
each case with the skill and without it (or with the old version), grades the graders, and opens a viewer to
compare. Turn repeated review notes into new graders there.

What the first round (2026-12-09, the skill before and after that day's method changes) taught:
- A run started as a subagent may not be allowed to write a report file. Ask it to return the report as its last
  message and save that yourself.
- Live pages differ between loads, so run the old and the new skill on the same site on the same day, and expect
  one run per case to be noisy: the two versions tied on the graders and split 3 to 2 in a blind comparison.
- The graders then checked report shape only. `06` was split (`08` holds scope and confidence labels), and `09`
  checks claims against what the run's trace shows it reading, so pass rates from before that change do not compare.

`claude plugin eval` (checked on Claude Code 2.1.337) finds and parses these cases from `skill/`, but it expects
a plugin. It may not load a bare skill folder like this one as the skill under test, and that was not
confirmed with a paid run, so use the skill-creator path until someone checks it.

## How to add a rule

1. Add an entry to `skill/data/rules.json`: `id` (`own.<area>.<short-name>`), `area` (one of the areas in
   `skill/scripts/build-rules.py`), `title.en`, `rule` (what good looks like, in your own words), `detect.from`
   (`dom` to measure, `spec` to read the content, `human` to judge) and `detect.how` (the pass/fail check, with
   what to report as not tested on a live site), `applies_to` (any, shop, service, tour, restaurant or app),
   `pages`, `severity` and `sources`. Open every source link first: it must load and support the rule's own
   threshold. Optional: `wcag` (the success criterion the rule restates, shown in the rule file) and `quote`
   (the sentence in the source that backs the rule, kept in the JSON only).
2. `npm run rules` to rebuild `skill/references/rules/`.
3. If it can be measured, add a check to `CHECKS` in `harness/draft.mjs` and a test page for it, then `npm test`.
4. Commit, re-run, review, score.
