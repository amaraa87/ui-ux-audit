# Audit method

Contents: 1 Steps in order, 2 Visual system yardsticks, 3 Rams as heuristics, 4 Other audit lenses,
5 Severity and ranking, 6 Report template.

## 1. Steps in order

Walk the site in this order. Each step names what to inspect, what to measure, and the rule file to open.
`collect.js` returns most of the numbers below (field names in brackets). Anything it cannot see, measure by
hand in Playwright with `getComputedStyle`, `getBoundingClientRect` and `querySelectorAll(...).length`.
`meta.status`, `meta.lcpMs`, `meta.cls` and `meta.consoleErrors` come from `audit-pages.mjs` only; on the
Playwright MCP path, measure speed by hand (a `largest-contentful-paint` and `layout-shift` observer read right
after the page loads, before scrolling) and read the console with `browser_console_messages`.

| # | Step | Inspect | Measure | Rules |
|---|---|---|---|---|
| 1 | Navigation | Menu items and their names, current-page marking, the logo link, footer, breadcrumbs on deep pages, what the first screen says | items per nav [navs], `aria-current` [navs.current], menu shown or hidden at 1280, first-screen text: is the offer stated? | navigation.md |
| 2 | Lists and filters | Every list of tours, products, services, posts: what each card shows, sorting, filters, paging | cards with picture / price / rating counted; picture shapes in one grid [images.ratios]; filter type (checkbox or radio) | lists.md |
| 3 | Detail pages | One page per item type: pictures, price, what is included, dates, policies, reviews, the main action | gallery count, main action above the fold at 390 (rect.top < innerHeight), price visible | detail.md |
| 4 | Forms and errors | Every form: field count, labels, help text, required marks, field types | [forms]: fields, unlabelled, placeholder-only, autocomplete, inputmode, font under 16 px. Do not submit forms on a live site; mark error-handling rules "not tested" unless it is a local or test copy | forms.md |
| 5 | Checkout and account | Cart, checkout, booking, inquiry steps, sign-in and sign-up pages (view only) | steps, guest option, total cost shown before the form, password rules visible | checkout.md |
| 6 | Search | Search field placement, what a query returns (only when searching is a GET and harmless) | field width, submit button, results page heading | search.md |
| 7 | Mobile | The same pages at 390 px | sideways scroll [meta.sideways], tap targets under 44 px and under 24 px [targets], fixed bars' share of the screen [fixed], tel: links, field font size | mobile.md |
| 8 | Accessibility | Contrast, headings, names, alt text, keyboard, focus, motion | [colour.lowContrast], [headings.h1, skips], [names.unnamed], [images.noAlt], `lang` [meta.lang], reduced-motion rule [meta.motionReduceRule]; Tab through the page once and watch the focus ring | accessibility.md |
| 9 | Trust and content | Contact details, prices, policies, reviews, about page, headings that say something, placeholder text left in | count of pages with contact info; generic link text [names.vagueLinks]; sample text like "Lorem" | trust-content.md |
| 10 | Visual system | Type, colour, surfaces, radii, buttons, spacing, icons, pictures | [type.sizes], [type.weights], [type.families], [colour.text], [colour.surfaces], [shape.radii], [shape.controlLooks]; defined values in [tokens] | section 2 below |
| – | Speed | Largest paint, layout shift, page weight | [meta.lcpMs], [meta.cls], console errors [meta.consoleErrors]: audit-pages.mjs only, by hand on the MCP path | performance-method.md |

Small sites skip what they do not have: a site without search marks the search step "not judged".
Audit at 1280 and 390 at least. Take a full-page screenshot of every page at both widths; point to it in findings.

## 2. Visual system yardsticks

"What the system defines" comes from the site first: its CSS custom properties [tokens], its design tokens
file or Tailwind config when you have the source. Count how many of the drawn values are not among them.
When the site defines nothing, use these defaults as the yardstick and say so in the finding.

| Layer | Count | Default yardstick | Why |
|---|---|---|---|
| Type | distinct font sizes on one page | 6 or fewer; body 16 px; nothing under 12 px; steps about 1.25x apart | Each extra size is a level the reader must decode |
| Weights | distinct font weights | 2 to 3 | |
| Families | distinct typefaces | 1, at most 2 | |
| Text colours | distinct text colours | 3 (primary, secondary, muted) plus white on dark | Near-identical greys look like mistakes |
| Surfaces | distinct background colours | 3 neutrals plus the accent | |
| Accent | colours used on main buttons | 1 | Two blues for two main actions reads as drift |
| Radii | distinct corner radii | 3 (controls, containers, full) | |
| Buttons | distinct button looks | 3 (main, secondary, text), one main per section | |
| Controls | heights | one height per size; a button and field in one row match | |
| Spacing | gaps for the same relationship (label to field, card padding) | one value per relationship, on a 4 or 8 px scale | |
| Icons | stroke widths, filled vs outline | one set, one style, one stroke | |
| Pictures | aspect ratios inside one grid | one per grid | |
| Lines | characters per line in body text | 45 to 75 on desktop; line height 1.4 to 1.6 | |
| Contrast | text against its background | 4.5:1, or 3:1 for 24 px+ or 18.66 px+ bold (WCAG 2.2 1.4.3) | |
| Targets | tap size on phones | 24 px minimum (WCAG 2.5.8 AA); 44 px recommended (2.5.5 AAA) | |

Sources for the yardsticks: WCAG 2.2 quick reference (https://www.w3.org/WAI/WCAG22/quickref/),
the ui-audit skill's visual-style checklist (https://github.com/tommygeoco/ui-audit), ux-audit.com's UI
audit (https://ux-audit.com/ui-audit/), U.S. Web Design System typography
(https://designsystem.digital.gov/components/typography/). The exact counts (6 sizes, 3 radii) are a
house choice inside the ranges those sources give, not a standard; say "the default" when you use them.

## 3. Dieter Rams' ten principles as audit questions

Source: https://www.vitsoe.com/us/about/good-design. One question per principle; use it to find problems the
rule files miss, and cite it as `rams-<n>`.

1. Innovative: does any new technique on the page shorten a task, or is it effect for its own sake (parallax, scroll tricks)?
2. Useful: does each page have one job and one main action, and does the first screen state the offer?
3. Aesthetic: is there order (one type scale, one spacing scale, aligned edges, one picture shape per grid)?
4. Understandable: do pressable things look pressable and say what they do; does the menu show where you are?
5. Unobtrusive: does the design stay behind the content (neutral surfaces, accent only on actions, nothing that moves by itself)?
6. Honest: any invented reviews, fake urgency, sample text, hidden costs?
7. Long-lasting: does it rely on conventions rather than this year's effects?
8. Thorough: is every value from the system, every state designed, formats (prices, phones, dates) written one way?
9. Environmentally friendly: on the web, the visitor's data, battery and time: page weight, picture weight, outside scripts.
10. As little design as possible: fewer of everything; does a section with nothing to say still get drawn?

## 4. Other audit lenses (ideas, reworded)

- From the ui-audit skill (https://github.com/tommygeoco/ui-audit): sections that always apply (visual
  hierarchy, visual style, accessibility) and sections that apply only when the site has them (navigation,
  usability of flows, onboarding, social proof, forms). Each check is pass, warn, fail or not applicable.
  Every interactive part has its states designed: default, hover, pressed, focus, disabled, loading, error,
  success. Content extremes: empty, one item, very long text, long words. The menu answers three questions:
  where am I, where can I go, how do I get back.
- From ux-audit.com's UI audit (https://ux-audit.com/ui-audit/): pull a page apart into layers (surfaces,
  media, type, controls, icons) and, per layer, count what is drawn against what the system defines. Also
  check whether the same component looks the same on every page, whether one word is used per thing, and
  call out what works and should be kept.
- Nielsen's ten heuristics (https://www.nngroup.com/articles/ten-usability-heuristics/) as a final sweep:
  status, real-world words, control and undo, consistency, error prevention, recognition over recall,
  efficiency, minimalism, error recovery, help.

## 5. Severity and ranking

Severity is what happens to the visitor, not how it looks.

| Severity | Meaning | Examples |
|---|---|---|
| high | Stops visitors: they cannot read, tap, send, find or trust what they came for | faint text, missing price, unlabelled form, sideways scroll, a menu that hides everything on desktop |
| medium | Slows visitors: they get there with effort or doubt | nine font sizes, a long form, menu names that overlap |
| low | Looks untidy: no effect on use, but less cared for | two icon stroke widths, near-identical greys |

A rule's file gives a default severity; raise or lower it for what you measured (one faint caption is not
the same as faint body text). Rank: high before medium before low; inside a level, the one on more pages or
nearer the main action first. Never report a rule you could not test as passed: mark it "not tested".

## 6. Report template

Short, plain English, no jargon (no "CTA", "PDP", "viewport" in sentences an owner reads). Start each finding
with its category, then a count of what was found, then what the system defines.

```
# UI/UX audit: <site> (<date>)
Pages: <list> at 1280 and 390 px. Read-only: no forms sent, no accounts made.

## Top fixes
1. [high] Contrast: 7 pieces of text under 4.5:1; the faintest is #9ca3af on #ffffff at 2.5:1 (14 px footer links). The standard asks 4.5:1.
   Where: /, /about; footer > ul > li > a
   Evidence: collect.js colour.lowContrast; shots/home-1280.png
   Rule: WCAG 2.2 1.4.3, https://www.w3.org/WAI/WCAG22/quickref/#contrast-minimum (or a rule id from references/rules with its source link)
   Fix: darken footer link colour to #6b7280 or darker.
2. [medium] Buttons: four versions of the main button on one page (40, 44 and 47 px high, two corner radii). The system defines one per size.
   ...

## Passed
<one line: what was checked and passed, e.g. "No sideways scroll, one main heading per page, all fields labelled.">

## Not tested
<rules that needed a form send, a sign-in or real visitor data>

## Монгол товч
<3 to 5 short sentences in plain Mongolian Cyrillic: the top fixes, no English words except names>
```

Keep the body to the top 10 to 15 findings; put the rest in a table at the end if needed.
