# Performance, and how to run an audit: 22 rules

## Contents

- method.ai-classifies-catalogue-decides (high): Let AI only name the pattern; let the rule decide
- method.exercise-failure-states (high): Test what happens when things go wrong
- method.interact-with-the-live-page (high): Click through the published site, not a picture of it
- method.only-report-what-was-seen (high): Report only what was actually observed
- method.prove-check-accuracy-first (high): Release an automatic check only after proving it agrees with people
- method.separate-phone-pass (high): Audit the phone version as its own pass
- method.walk-the-main-task-as-newcomer (high): Walk the main task from start to finish as a new visitor
- performance.fast-first-view (high): Make pages show their main content quickly
- performance.key-paths-work (high): Test the main path of the live site regularly
- performance.no-overlap-at-any-width (high): Keep content from overlapping or being cut off at any width
- performance.quick-response-on-phones (high): Make pages respond quickly to taps on phones
- performance.works-when-extras-fail (high): Keep the site usable when an add-on fails to load
- method.audit-before-launch (medium): Audit a new or changed site before it goes live
- method.clean-browser-and-test-data (medium): Test from a clean browser with made-up details
- method.cover-every-journey-area (medium): Check every part of the visitor's journey, not just the last step
- method.finding-says-where-what-which-how-bad (medium): Give every finding a place, a description, a rule and a severity
- method.order-by-severity-and-reach (medium): Order findings by how bad and how many visitors meet them
- method.recheck-earlier-findings (medium): Recheck earlier findings on every new audit run
- method.severity-is-visitor-impact (medium): Rate severity by harm to the visitor, not by ease of fixing
- method.three-outcomes-per-check (medium): Mark every check as passed, problem or not tested
- method.walkthrough-questions-each-step (medium): Ask the same three questions at every step
- method.finding-neutral-with-consequence (low): Word each finding neutrally, with its cost and its fix

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding.

### method.ai-classifies-catalogue-decides: Let AI only name the pattern; let the rule decide
high | read the content | any / any

Where an automatic audit uses AI, the AI only classifies which design pattern a page uses, choosing from a short list of predefined answers. Whether that pattern is good, and what to do instead, comes from the fixed research-based rule, never from generated advice. A wrong classification is then easy for anyone to spot.

Check: For each check answered by an AI judge: the prompt offers 2 to 10 predefined answer options, and both the verdict and the finding text are looked up from the rule catalogue. Fail the run if any verdict, finding text or recommended fix was written freely by the model.

Sources: https://baymard.com/blog/ux-ray-progress-2026 https://baymard.com/research-articles/ai-heuristic-evaluations

### method.exercise-failure-states: Test what happens when things go wrong
high | measure on the page | any / any

An audit does not stop at the smooth path with correct input. It deliberately triggers the failure states: an empty or wrong form entry, a search with no matches, an unavailable item, a refused payment, because many serious problems live there. States that could not be triggered are reported as untested.

Check: For each form: submit it empty, then with an invalid email and phone number. For each search field: send a nonsense query. For each filtered list: pick a combination with no matches. Capture the resulting state and run the error rules on it. Fail the run when a form, search or filter exists and none of its failure states was exercised.

Sources: https://baymard.com/blog/heuristic-evaluation-find-ux-issues

### method.interact-with-the-live-page: Click through the published site, not a picture of it
high | read the content | any / any

The audit runs on the live, published site and interacts with it: opening menus, clicking, hovering, typing, going back, moving between pages. A screenshot alone misses the large share of problems that only appear through interaction, and a draft can behave differently from what visitors get.

Check: The run log for each page targets the published URL and contains interaction steps (open the menu, open a gallery image, submit the form, use the browser back button). Fail the run if the evidence is static screenshots only or only the unpublished preview was checked.

Sources: https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/research-articles/gpt-ux-audit

### method.only-report-what-was-seen: Report only what was actually observed
high | read the content | any / any

A finding refers to something present in the evidence of this audit run. The audit gives no generic advice about pages or screen sizes it did not look at, and does not recommend adding something the page already has.

Check: Each finding points to an element locator or a spec path captured in this run. Fail the run for a finding without such a reference, a finding about a page or width that was not rendered, or a finding recommending a feature whose presence check passed.

Sources: https://baymard.com/research-articles/gpt-ux-audit

### method.prove-check-accuracy-first: Release an automatic check only after proving it agrees with people
high | read the content | any / any

Before an automatic check is switched on, its results are compared line by line with human reviewers on the same pages across a broad set of at least 20 real sites, and it is released only when it agrees at least 95% of the time. The measured rate is kept on record.

Check: Each rule with rendered-page or AI-judge detection carries an accuracy record: number of sites compared and agreement rate. Fail (keep the rule switched off) when the record is missing, covers fewer than 20 sites, or shows agreement below 95%.

Sources: https://baymard.com/blog/year-in-review-2025-and-2026-roadmap https://baymard.com/research-articles/ai-heuristic-evaluations

### method.separate-phone-pass: Audit the phone version as its own pass
high | read the content | any / any

The phone experience is audited in a dedicated pass over every page and flow, not as a quick look at the end of the desktop review: many problems only show on a small touch screen.

Check: The audit run holds two result sets per page: one at a desktop width (for example 1280px) and one at a phone width (for example 390px) with touch emulation. Fail the run if rendered-page checks exist for one width only.

Sources: https://baymard.com/blog/benefits-ux-audit-ecommerce https://baymard.com/blog/competitive-analysis-ux https://baymard.com/blog/conversion-audit https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/ecommerce-ux-research-audit-guide https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/ux-audit-checklist-template

### method.walk-the-main-task-as-newcomer: Walk the main task from start to finish as a new visitor
high | measure on the page | any / any

Before checking rule by rule, the audit completes the site's main task as a first-time visitor would, from the entry page to the end, using only what is visible on each page, and notes every point of hesitation or searching.

Check: Scripted path at both widths: home, then a list, then a detail page, then the form or order step, then its confirmation, following only visible links and buttons (no typed addresses). Fail when a step cannot be reached that way, and record the number of clicks and scroll distance for each step.

Sources: https://baymard.com/blog/benefits-ux-audit-ecommerce https://baymard.com/blog/ecommerce-ux-research-audit-guide https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/usability-testing https://baymard.com/blog/ux-research-methods https://baymard.com/research-articles/return-on-click-investment

### performance.fast-first-view: Make pages show their main content quickly
high | measure on the page | any / any

Pages load fast on an ordinary phone connection: pictures are compressed and sized for the screen, files are cached, and the content in view comes first. Where a wait cannot be avoided, a loading indicator shows that something is happening. Slow pages lose visitors before they have seen anything.

Check: Load each page at 390px width with a mid-range phone and 4G throttling profile. Fail if the largest visible element takes longer than about 3 seconds to appear, if any image file is more than twice the size at which it is displayed, or if an action that takes over a second shows no loading cue.

Sources: https://baymard.com/blog/ux-statistics https://baymard.com/blog/website-usability https://baymard.com/blog/what-is-ux

### performance.key-paths-work: Test the main path of the live site regularly
high | measure on the page | any / any

The pages every customer must pass through (detail page, cart or form, checkout or booking) are walked end to end on the live site at regular intervals, about weekly, at phone and desktop sizes; the home page, lists, search and help pages come next. Breakage creeps in with small updates long after launch and raises no alarm, and one error page, wrong link or stuck button on this path turns away nearly everyone who meets it.

Check: On the published site, at 390px and 1280px width, follow home → list → detail → form or checkout up to (not including) the final submission, and request every link on those pages. Fail on any link or file request that returns an error status, any link that lands on a page unrelated to its label, any button that does nothing when clicked, and any uncaught script error. Record the date of the last passing run and warn when it is more than 7 days old.

Sources: https://baymard.com/research-articles/bugs-and-user-experience https://baymard.com/research-articles/ecommerce-layout-bugs https://baymard.com/research-articles/mobile-commerce-design

### performance.no-overlap-at-any-width: Keep content from overlapping or being cut off at any width
high | measure on the page | any / any

A page holds together not only at typical phone and desktop sizes but at the widths in between and in every state: with the menu or a fold-out open, with error messages showing, with fields filled in by the browser. Text never stacks on other text, nothing covers a button, nothing is cut off. Visitors read such breakage as an unprofessional or even hacked site and leave, most of all on order and payment pages.

Check: Render each page at 320, 360, 390, 480, 600, 768, 900, 1024, 1280, 1440 and 1920px width, in its default state and with the menu open, each fold-out open, the form submitted empty (errors showing) and the form fields autofilled. In each case fail if two text boxes, or a text box and a control, intersect; if text overflows its container and is clipped; if an element lies partly outside the viewport; or if the page scrolls sideways (document width greater than viewport width).

Sources: https://baymard.com/research-articles/bugs-and-user-experience https://baymard.com/research-articles/ecommerce-layout-bugs https://baymard.com/research-articles/mobile-commerce-design https://baymard.com/research-articles/native-mobile-apps-launch https://baymard.com/research-articles/perceived-security-of-payment-form

### performance.quick-response-on-phones: Make pages respond quickly to taps on phones
high | measure on the page | any / any

On a phone, every tap on a link, button or filter gets a visible reaction straight away, pages load quickly, and nothing jumps around as late parts arrive. Slow reactions on phone sites are common and serious: visitors tap again, lose their place in a shifting layout, and some give up.

Check: At 390px width on a throttled mobile connection, measure the home, list and detail pages: fail if Interaction to Next Paint exceeds 200 ms, Largest Contentful Paint exceeds 2.5 s, or Cumulative Layout Shift exceeds 0.1.

Sources: https://baymard.com/research-articles/native-mobile-apps-launch

### performance.works-when-extras-fail: Keep the site usable when an add-on fails to load
high | measure on the page | any / any

The core of every page (text, pictures, links, forms) is a sturdy baseline that works on old or weak devices without any enhancement; richer features are layered on top only where the device supports them, so a failing feature costs just that feature. Third-party extras such as chat, maps, review widgets or ads improve the page once they load and never take a key step down with them when they do not.

Check: Load each key page three times: normally, with all third-party hosts blocked, and with scripting disabled or a script error injected. In the two degraded runs fail if the main content is blank, the menu links cannot be followed, or the contact, booking or order form cannot be filled in and sent. List the console errors seen in the normal run.

Sources: https://baymard.com/research-articles/bugs-and-user-experience https://baymard.com/research-articles/ecommerce-layout-bugs https://baymard.com/research-articles/mobile-commerce-design https://baymard.com/research-articles/telco-ux-research

### method.audit-before-launch: Audit a new or changed site before it goes live
medium | judge | any / any

A new site, or a page or flow that has just been redesigned, is checked while it is still a draft, so problems are settled as design choices instead of being discovered by visitors after launch. The same checks then run again on the published site.

Check: Look at the publish and audit run records. On every publish of a new site or of a changed page or form, look for a check run on that exact draft version. Fail if there was none, or if the draft check reported high-severity problems that were published unchanged without the owner reviewing them.

Sources: https://baymard.com/blog/benefits-ux-audit-ecommerce https://baymard.com/blog/ecommerce-ux-research-audit-guide https://baymard.com/blog/ux-design-principles https://baymard.com/blog/ux-design-process https://baymard.com/blog/ux-research-methods https://baymard.com/blog/what-is-ux

### method.clean-browser-and-test-data: Test from a clean browser with made-up details
medium | judge | any / any

Every audit pass starts in a browser without cookies, history, a saved sign-in or stored form entries, so it meets the site the way a first-time visitor does. Forms are filled in with a prepared set of invented personal details, never with real people's data.

Check: Look at the run log of the audit. Fail if the browser profile kept cookies, a sign-in or autofill data from an earlier session, or if real personal data was typed into any form.

Sources: https://baymard.com/blog/usability-testing

### method.cover-every-journey-area: Check every part of the visitor's journey, not just the last step
medium | read the content | any / any

A full audit covers each stage in turn: home page and menu, finding things (lists, search, filters), the detail page, the cart or order summary, the checkout or booking form, and the phone experience across all of them. Problems early in the journey lose visitors before they ever reach the form.

Check: Group the run's results by area (home, navigation, list, search, detail, checkout-inquiry, mobile). Fail the run if an area whose pages or sections exist on the site has zero checks executed.

Sources: https://baymard.com/blog/competitive-analysis-ux https://baymard.com/blog/conversion-audit https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/ecommerce-ux-research-audit-guide https://baymard.com/blog/ux-audit https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/blog/ux-research-methods https://baymard.com/research-articles/comparing-conversion-rates-is-nonsense

### method.finding-says-where-what-which-how-bad: Give every finding a place, a description, a rule and a severity
medium | read the content | any / any

Every finding is written in one fixed format: the exact place (page and element), a plain description of what happens, the standard it breaks, and how severe it is; a proposed change with a way to tell it is fixed completes it. A remark without these parts is an opinion, and cannot be reproduced or tracked.

Check: Each finding object has non-empty values for: page plus element locator, description, rule id with its source URL, severity. Fail the run for any finding missing one of them, and for any finding whose rule id is not in the catalogue.

Sources: https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/present-ux-research-findings-stakeholder-buy-in https://baymard.com/blog/ux-audit-checklist-template

### method.order-by-severity-and-reach: Order findings by how bad and how many visitors meet them
medium | read the content | any / any

The report ranks findings by combining severity with how many visitors are likely to run into the issue, so roadblocks most people hit come first. Small details stay in the list, because together they add up to a tiring site.

Check: Every finding has a severity and a reach value (share of visitors who meet the element, for example home page top = all, an error state = a few). Fail the run if the report order is not the combination of the two, or if low-severity findings were dropped instead of listed last.

Sources: https://baymard.com/blog/benefits-ux-audit-ecommerce https://baymard.com/blog/building-ux-research-team https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/global-sportswear-brand-builds-clearer-ux-priorities https://baymard.com/blog/hidden-cost-bad-ux-revenue-calculator https://baymard.com/blog/ux-audit-checklist-template https://baymard.com/blog/ux-ray-2-point-0-launch

### method.recheck-earlier-findings: Recheck earlier findings on every new audit run
medium | judge | any / any

The audit keeps a record of what it reported before. Each new run tests every earlier finding again and marks it as fixed or still present, so a repair is confirmed instead of assumed and the site's progress over time can be seen.

Check: Compare this run with the stored findings of the previous run on the same site. Fail if any earlier finding has no status in this run (fixed, still present or not tested), or if a finding is marked fixed although its check was not run again.

Sources: https://baymard.com/blog/building-ux-research-team https://baymard.com/blog/ecommerce-ux-research-audit-guide https://baymard.com/blog/ux-research https://baymard.com/blog/ux-research-methods

### method.severity-is-visitor-impact: Rate severity by harm to the visitor, not by ease of fixing
medium | read the content | any / any

Severity states how badly a visitor who meets the problem is hurt: a brief interruption, a full stop that needs working around, or being unable to finish. The effort to fix it is recorded separately and only enters when deciding the order of work.

Check: Each rule carries a fixed severity and each finding copies it unchanged; effort or autofix is a separate field. Fail the run if a finding's severity differs from its rule's severity or was computed from the autofix flag.

Sources: https://baymard.com/blog/ecommerce-ux-audit https://baymard.com/blog/ecommerce-ux-research-audit-guide https://baymard.com/blog/heuristic-evaluation-find-ux-issues https://baymard.com/blog/ux-audit-checklist-template

### method.three-outcomes-per-check: Mark every check as passed, problem or not tested
medium | read the content | any / any

Each check in an audit ends with one of three outcomes: passed, problem, or not tested. A check that could not be run is shown as not tested, so a gap in the review is never mistaken for a pass.

Check: In the audit run's result list every applicable rule id has exactly one status out of pass / issue / not-tested. Fail the run if a rule is missing, or if a rule that needs rendered-page or human evidence is marked pass without that evidence attached.

Sources: https://baymard.com/blog/ux-audit-checklist-template

### method.walkthrough-questions-each-step: Ask the same three questions at every step
medium | judge | any / any

While walking a task such as booking, ordering or sending an inquiry, the audit asks at each single step whether a first-time visitor would know what to do, would notice the control that does it, and would see clear feedback that it worked. Using one fixed set of questions everywhere keeps the review from drifting toward whatever the reviewer happens to dislike.

Check: For every step of the main task, from the entry page to the confirmation, record yes or no for the three questions. Fail a step when any answer is no, and fail the run when any step has no recorded answers.

Sources: https://baymard.com/blog/ecommerce-ux-research-audit-guide https://baymard.com/blog/ux-research-methods

### method.finding-neutral-with-consequence: Word each finding neutrally, with its cost and its fix
low | judge | any / any

A finding tells what visitors run into, what that costs the business, and the change that solves it. It is stated plainly and with confidence as what the evidence shows, without blaming whoever built the page and without vague hedging.

Check: Read every finding text. Fail if it names no consequence for visitors or the business, gives no concrete next step, criticises the owner or designer personally, or softens the point with words like maybe or perhaps without a reason.

Sources: https://baymard.com/blog/present-ux-research-findings-stakeholder-buy-in
