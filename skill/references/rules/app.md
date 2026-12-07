# Web apps: states, feedback and data: 18 rules

Read the contents list, then only the entries that fit the task: search this file for `### <id>`.

## Contents

- app.delete-confirmation-names-item (high): Make a delete confirmation name the item and the consequence
- app.failed-load-explains-and-retries (high): When data fails to load, say so and offer a retry
- app.session-timeout-warns-and-keeps-work (high): Warn before a session times out and keep the work
- app.unsaved-changes-not-lost-silently (high): Ask before closing a view throws away unsaved changes
- app.blocking-dialog-only-when-needed (medium): Block the screen only for warnings and steps the task needs
- app.empty-view-explains-and-starts (medium): Say what belongs in an empty view and offer the first step
- app.main-button-same-position (medium): Keep the main button in the same place across dialogs and forms
- app.no-forced-tour (medium): Let new users start working; keep tours short and skippable
- app.page-load-shows-content-outline (medium): Show the page's outline while it loads, not a blank screen
- app.progress-for-long-waits (medium): Show progress and a stop control for waits over ten seconds
- app.row-and-bulk-actions-in-view (medium): Show row actions without hover and bulk actions once rows are selected
- app.saved-state-is-shown (medium): Show that a change was saved, including automatic saves
- app.self-closing-message-not-for-errors (medium): Keep errors and required actions out of messages that close themselves
- app.table-numbers-header-sort (medium): Right-align numbers, keep headers in view and mark the sorted column
- app.unavailable-button-says-why (medium): Say why a button is unavailable, or keep it enabled
- app.view-state-in-address (medium): Keep filters, search, sorting, tab and page in the address
- app.settings-where-expected (low): Put general settings in one expected place, view options in the view
- app.shortcuts-shown-beside-commands (low): Show keyboard shortcuts beside the commands they trigger

## Rules

Highest severity first. Each rule: id, severity, how to check it, the site types and pages it fits, what good looks like, the check, and its sources. Cite the id and one source link in a finding. A check describes the whole test: on a live site run the read-only part and report the rest as not tested.

### app.delete-confirmation-names-item: Make a delete confirmation name the item and the consequence
high | measure on the page | app / any

A confirmation before an action that cannot be undone names the exact item (or how many items), says what will be lost, and labels its buttons with the outcomes, such as 'Delete file' and 'Keep file', instead of Yes and No. Routine actions get no confirmation, and actions that are easy to reverse get an undo instead.

Check: Only on sample or sandbox items already present in the session the audit was given (demo data; never create an item for the test): press the delete or remove control, read the dialog, then cancel; never confirm. Fail if the text only asks 'Are you sure?' without the item's name or count, if it does not say what is lost or that it cannot be undone, if the buttons read Yes/No or OK/Cancel, or if the destructive button is the default (focused when the dialog opens). Where no safe item exists, or it is unknown whether the control deletes at once, do not press it and report 'not tested'. Whether an undo or a confirmation exists at all is checked by mobile.undo-or-confirm-risky-actions.

Sources: https://www.nngroup.com/articles/confirmation-dialog/ https://www.carbondesignsystem.com/building-blocks/core/patterns/common-actions https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs

### app.failed-load-explains-and-retries: When data fails to load, say so and offer a retry
high | measure on the page | app / any

When part of a screen cannot load its data, the loading sign goes away and a message in that place says what went wrong and offers a button to try again.

Check: Block one read-only data request of a list, table or dashboard panel (intercept a GET call; never block or replay a request that writes) and reload the view. Fail if the spinner or placeholder stays with no message, if the area is left blank, or if a message appears without a retry control. Then unblock the request and press the retry control: fail if the content still does not load. If the view's read requests cannot be told apart from writes, report 'not tested'. Whole error pages and failed form submissions are checked by errors.error-page-offers-way-forward, failing third-party add-ons by performance.works-when-extras-fail.

Sources: https://web.dev/articles/fetch-api-error-handling https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states https://www.nngroup.com/articles/empty-state-interface-design/

### app.session-timeout-warns-and-keeps-work: Warn before a session times out and keep the work
high | read the content | app / any

Before signing someone out for inactivity the app warns them and gives at least 20 seconds to extend the session with one simple action. If the session does end, signing in again brings back the same screen with everything entered so far.

Check: Do not sign in and do not wait out a session on purpose. Read the help pages, the sign-in page and any notice on screen for a stated time limit and for what happens to unsaved work when it runs out. If a timeout warning appears during the audit, fail if it leaves less than 20 seconds to respond or has no control to stay signed in. If the session ends during the audit, fail if no warning came first. Whether entered data survives signing in again cannot be checked read-only: report that part as 'not tested'. Landing on the right page after sign-in is checked by account.return-to-place-after-sign-in.

Sources: https://www.w3.org/WAI/WCAG22/Understanding/re-authenticating.html https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html https://www.w3.org/WAI/WCAG22/Understanding/timeouts.html

### app.unsaved-changes-not-lost-silently: Ask before closing a view throws away unsaved changes
high | measure on the page | app / any

Closing, cancelling or leaving a form, dialog or editor that holds unsaved changes never discards them silently: the app either keeps them as a draft or asks whether to save, discard or carry on editing.

Check: Only in forms with an explicit Save button (skip auto-saving forms, where typing already changes stored data; if no form with a Save button can be reached, report 'not tested'): type a few characters into one field without saving, then in turn press the close X, Cancel, Escape and an in-app navigation link. Pass if a prompt offers to keep editing, save or discard, or if the typed text is still there on return. Fail if the view closes and the text is gone with no prompt. Always finish by discarding. The browser's own 'Leave site?' prompt on reload or tab close counts as a prompt.

Sources: https://www.nngroup.com/articles/cancel-vs-close/ https://www.carbondesignsystem.com/building-blocks/core/patterns/common-actions https://shopify.dev/docs/apps/launch/built-for-shopify/requirements

### app.blocking-dialog-only-when-needed: Block the screen only for warnings and steps the task needs
medium | judge | app / any

A dialog that blocks the rest of the screen is kept for warnings about lost work or irreversible actions and for input the current task cannot continue without. Surveys, announcements and other content unrelated to what the person is doing do not interrupt in a blocking dialog, and Escape closes any dialog.

Check: List every blocking dialog met while walking the main tasks, with what opened it. Fail a dialog whose content is unrelated to the task in progress (a survey, a rating request, a feature announcement, an upsell), and one that opens with no action by the person unless it warns of an error or of work about to be lost. Fail a dialog that asks for a decision which needs information visible only on the page behind it. Press Escape in each (it cancels, it does not confirm) and fail if the dialog stays open. Dialogs on first page load are checked by home.no-popup-on-load; focus moving into the dialog and back by accessibility.controls-built-as-what-they-are and accessibility.keyboard-works-with-visible-focus.

Sources: https://www.nngroup.com/articles/modal-nonmodal-dialog/ https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/

### app.empty-view-explains-and-starts: Say what belongs in an empty view and offer the first step
medium | measure on the page | app / any

A list, panel or dashboard with nothing in it yet says what will appear there and gives a button or link that starts adding it. A blank area or a lone 'No data' leaves people unsure whether the app is still loading, has failed or is simply unused.

Check: Open views that hold no content yet: a new or demo account, an empty list, favourites, notifications, a dashboard panel without data. Fail if the area is blank, or shows only a short 'No data' or 'No records' line with neither a sentence saying what would appear there nor a button or link that starts creating or adding it. Exception: where the person has no right to add content, the explanation alone passes. If every reachable view has content, report 'not tested'. An empty result after filtering belongs to list.empty-filter-result-has-way-back.

Sources: https://www.nngroup.com/articles/empty-state-interface-design/ https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states

### app.main-button-same-position: Keep the main button in the same place across dialogs and forms
medium | measure on the page | app / any

Within one product the confirming button always sits on the same side of the cancelling one, and button rows are aligned the same way in the same kind of container. Which side is chosen matters less than never switching it.

Check: Open every dialog and every page form that has both a confirming button (save, create, apply, delete) and a cancelling one. For each, record from the bounding boxes which of the two is further left and whether the button row is aligned to the left or the right edge of its container. Compare dialogs with dialogs and page forms with page forms: fail if the order or the alignment differs within one group. If fewer than two dialogs and fewer than two page forms can be reached, report 'not tested'. A documented design-system rule that sets different placements for dialogs and for full pages is not a failure.

Sources: https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/ https://www.nngroup.com/articles/consistency-and-standards/

### app.no-forced-tour: Let new users start working; keep tours short and skippable
medium | measure on the page | app / any

First use leads straight into the product. A tour, walkthrough or set of setup questions is brief, can be skipped from its first step and can be found again later; help shown in context at the moment of need replaces long tutorials up front.

Check: In a fresh browser profile open the app's first-run state through a demo, trial or sample workspace that needs no sign-in; if there is none, report 'not tested'. Fail if a tour, carousel or setup wizard of several steps opens by itself and its first step has no visible Skip or Close control, or if the interface behind it cannot be used until every step has been viewed. Report the number of steps. After skipping, fail if no help or menu entry reopens the tour. Setup the product cannot work without, such as choosing a workspace, is exempt.

Sources: https://www.nngroup.com/articles/mobile-app-onboarding/ https://www.nngroup.com/articles/onboarding-tutorials/ https://developer.apple.com/design/human-interface-guidelines/onboarding

### app.page-load-shows-content-outline: Show the page's outline while it loads, not a blank screen
medium | measure on the page | app / any

While a whole view takes between about 1 and 10 seconds to load, the content area shows a placeholder in the shape of the coming content (a skeleton), so the screen is never blank or reduced to a bare header and footer. A spinner suits a single panel that is loading, and a load under 1 second needs neither.

Check: Slow the network down (throttling only delays requests), reload each main view and take a screenshot 1 second after navigation starts. Fail if the load takes more than 1 second and the content area is blank or shows only the header, footer and background. Report a lone spinner in an otherwise empty full page as a lead, not a failure. A spinner inside one card or panel passes. Without throttling, note any placeholder that flashes for a load finishing in under 1 second as a lead.

Sources: https://www.nngroup.com/articles/skeleton-screens/ https://www.carbondesignsystem.com/building-blocks/core/patterns/loading https://developer.apple.com/design/human-interface-guidelines/loading

### app.progress-for-long-waits: Show progress and a stop control for waits over ten seconds
medium | measure on the page | app / any

A wait of more than about 1 second shows that the system is working. A wait of more than about 10 seconds shows how far it has got (a percentage, a step count or the items done) and offers a way to stop it; a looping spinner alone does not carry a long wait.

Check: Open the views that load or compute the most (reports, dashboards, long lists, search, export previews) and time each wait from the click to the finished content. Fail if a wait over 1 second shows no busy sign. Fail if a wait over 10 seconds shows only a looping spinner or placeholder with no percentage, step count or time estimate, or offers no cancel or stop control. Do not start imports, exports or other jobs that change data. If no wait over 10 seconds can be reached read-only, report that part as 'not tested'. The 1-second sign after a form's main button is checked by checkout-inquiry.feedback-after-main-button.

Sources: https://www.nngroup.com/articles/response-times-3-important-limits/ https://www.nngroup.com/articles/progress-indicators/

### app.row-and-bulk-actions-in-view: Show row actions without hover and bulk actions once rows are selected
medium | measure on the page | app / any

Each row of a table or list shows its actions, or one menu button for them, without the pointer having to rest on the row. Where people apply one action to many rows, rows can be selected with checkboxes, including a select-all, and the actions for the selection then appear above or below the table.

Check: With the pointer away from the table, fail if rows have actions that appear only on hover and show no action or menu button otherwise; Tab into a row and fail if its actions cannot be reached by keyboard. If rows have checkboxes, tick two of them (selecting changes nothing), fail if no action buttons or menu for the selection appear above or below the table or if there is no select-all checkbox, then untick them; press no action. A long list with a repeatable row action and no way to select several rows is reported as a lead for a human, not a failure.

Sources: https://www.nngroup.com/articles/data-tables/ https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines

### app.saved-state-is-shown: Show that a change was saved, including automatic saves
medium | measure on the page | app / any

After a save, a submit or another change, a visible message near the action confirms the result. Where changes save by themselves, the view says so, for example with 'Saved' beside the field, so nobody hunts for a Save button or wonders whether the change took effect.

Check: Read-only part: open each editing view (settings, profile, record forms). Fail if it has no save or submit control and also no visible text or indicator saying that changes are saved automatically. Do not save or submit anything yourself. If a save does happen during the audit (demo or sandbox data), fail when no visible confirmation follows at or near the control that was used, or when the only confirmation is a message that closes by itself; otherwise report the confirmation part as 'not tested'.

Sources: https://www.nngroup.com/articles/efficiency-vs-expectations/ https://www.nngroup.com/articles/visibility-system-status/ https://design-system.service.gov.uk/components/notification-banner/ https://m3.material.io/components/snackbar/guidelines

### app.self-closing-message-not-for-errors: Keep errors and required actions out of messages that close themselves
medium | measure on the page | app / any

A message that disappears by itself (a toast) carries only minor confirmations whose content can also be seen elsewhere. Errors, warnings and anything the person must act on stay until dismissed, and each message is announced to screen readers without taking keyboard focus.

Check: Trigger a passing message with a harmless action such as a copy-link button, and watch for any that appear during the audit; record how long each stays on screen. Fail if an error or warning message closes by itself, if a message that closes by itself is the only place where its information or its action appears, if its container has no role=status, role=alert or aria-live, or if keyboard focus jumps to a message that holds no control. If no such message can be triggered read-only, report 'not tested'.

Sources: https://atlassian.design/components/flag/usage https://www.w3.org/WAI/ARIA/apg/patterns/alert/ https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines https://m3.material.io/components/snackbar/guidelines https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html

### app.table-numbers-header-sort: Right-align numbers, keep headers in view and mark the sorted column
medium | measure on the page | app / any

In a data table, numbers that people compare are right-aligned so the digits line up, the header row stays visible while a long table scrolls, and the column the table is sorted by shows its direction both on screen and in code (aria-sort).

Check: For each data table at 1280px: read the computed text-align of the cells in columns of amounts, counts or measures and fail if they are not right-aligned; identifiers such as order numbers, phone numbers and dates are exempt. If the table is taller than the viewport, scroll to its middle and fail if the header row is no longer visible. Click a sortable column header (sorting only changes the view) and fail if no arrow or other mark shows the sorted column and its direction, or if that header cell has no aria-sort attribute.

Sources: https://design-system.service.gov.uk/components/table/ https://www.nngroup.com/articles/data-tables/ https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/ https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines

### app.unavailable-button-says-why: Say why a button is unavailable, or keep it enabled
medium | measure on the page | app / any

A greyed-out button gives no reason and often cannot be reached by keyboard, so the main action stays enabled and explains what is missing when pressed. Where a control has to be disabled, visible text next to it says what will enable it; a tooltip does not count.

Check: On each form, dialog and toolbar in its first state, list the visible controls with the disabled attribute or aria-disabled=true. Fail each main action (save, continue, submit, create) that is disabled while no visible text nearby states what is needed to enable it. Exceptions: controls whose condition is plain from the same component, such as Previous on the first page of a pager, or bulk actions while no row is selected.

Sources: https://atlassian.design/components/button/usage https://design-system.service.gov.uk/components/button/ https://www.carbondesignsystem.com/building-blocks/core/patterns/disabled-states

### app.view-state-in-address: Keep filters, search, sorting, tab and page in the address
medium | measure on the page | app / any

The address in the browser reflects the view on screen: the applied filters, search words, sort order, open tab and page number. Reloading, bookmarking or sending the link then shows the same view instead of the default one.

Check: On a list, table or dashboard, apply a filter, a sort order and a search, switch a tab and go to page 2 (all read-only). After each step read location.href and open that address in a new tab of the same session. Fail if the new tab shows a different view, with the filter, sort order, search words, tab or page lost. Exempt: passing states such as open menus, hover and unsaved form input. What the Back button does is checked by list.back-undoes-filter-sort.

Sources: https://www.w3.org/2001/tag/doc/IdentifyingApplicationState

### app.settings-where-expected: Put general settings in one expected place, view options in the view
low | measure on the page | app / any

Settings that affect the whole account or app sit in one place reached from the main navigation or the account menu under a plain name such as Settings. Options that affect only the current view, such as columns, sorting or filters, are changed in that view, not on a separate settings page.

Check: From three different app screens that the audit session can already reach (demo screens or a session that is already signed in; otherwise report 'not tested'), look for a control named Settings or Preferences in the main navigation or the account menu. Fail if it is missing from any of them, or if account-wide settings can be reached only through a three-dot (kebab or meatball) menu attached to a content item. Report as a lead for a human any option that changes only the current view but can be set only on a separate settings page.

Sources: https://www.nngroup.com/articles/contextual-menus-guidelines/ https://developer.apple.com/design/human-interface-guidelines/settings

### app.shortcuts-shown-beside-commands: Show keyboard shortcuts beside the commands they trigger
low | read the content | app / any

If the app has keyboard shortcuts, each one is shown next to its command in the menu, tooltip or button, or in a shortcut list that opens from the interface. Shortcuts made of a single letter, digit or symbol can be switched off or changed.

Check: Applies only if shortcuts exist: look for a shortcuts entry in the help or account menu, kbd elements, aria-keyshortcuts attributes and key hints in tooltips and menus. Do not press shortcut keys to find out what they do, because they may change data. Fail if the help text or the code shows that shortcuts exist but no menu, tooltip or in-app list displays them. If single-character shortcuts are listed, fail when the settings offer no way to turn them off or remap them (shortcuts that only work while their own component has focus are exempt). If no shortcut is found, skip the rule.

Sources: https://www.nngroup.com/articles/flexibility-efficiency-heuristic/ https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/ https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html
