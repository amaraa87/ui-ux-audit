# Performance: 5 rules

Read the contents list, then only the entries that fit the task: search this file for `### <id>`.

## Contents

- performance.fast-first-view (high): Make pages show their main content quickly
- performance.key-paths-work (high): Test the main path of the live site regularly
- performance.no-overlap-at-any-width (high): Keep content from overlapping or being cut off at any width
- performance.quick-response-on-phones (high): Make pages respond quickly to taps on phones
- performance.works-when-extras-fail (high): Keep the site usable when an add-on fails to load

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. A check describes the whole test: on a live site run the read-only part and report the rest as not tested.

### performance.fast-first-view: Make pages show their main content quickly
high | measure on the page | any / any

Make meaningful content visible early and minimize unexpected layout movement. Communicate progress during meaningful waits.

Check: Repeat lab runs under recorded device, network and cache conditions. Record LCP and load-window CLS as diagnostics. Where field data exists, report its scope and compare LCP, INP and CLS against their 75th-percentile thresholds. Test feedback for waits as an interaction check.

Sources: https://web.dev/articles/vitals https://web.dev/articles/cls

### performance.key-paths-work: Test the main path of the live site regularly
high | measure on the page | any / any

The pages every customer must pass through (detail page, cart or form, checkout or booking) are walked end to end on the live site at regular intervals, about weekly, at phone and desktop sizes; the home page, lists, search and help pages come next. Breakage creeps in with small updates long after launch and raises no alarm, and one error page, wrong link or stuck button on this path turns away nearly everyone who meets it.

Check: On the published site, at 390px and 1280px width, follow home → list → detail → form or checkout up to (not including) the final submission, and request every link on those pages. Fail on any link or file request that returns an error status, any link that lands on a page unrelated to its label, any button that does nothing when clicked, and any uncaught script error. Record the date of the last passing run and warn when it is more than 7 days old.

Sources: https://baymard.com/research-articles/bugs-and-user-experience https://baymard.com/research-articles/ecommerce-layout-bugs https://baymard.com/research-articles/mobile-commerce-design

### performance.no-overlap-at-any-width: Keep content from overlapping or being cut off at any width
high | measure on the page | any / any

Keep essential content and controls available when the layout changes, including while menus or validation messages are open.

Check: Inspect widths around the affected breakpoint and reproduce clipping, unwanted overlap or page-level scrolling in the relevant state. For WCAG 1.4.10, test the applicable reflow dimensions and check exceptions for content that needs a two-dimensional layout.

Sources: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html https://baymard.com/research-articles/ecommerce-layout-bugs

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
