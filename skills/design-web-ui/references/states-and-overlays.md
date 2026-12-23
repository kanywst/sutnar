<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# States and overlays

Empty, loading, optimistic, error, offline and permission states. Dialogs, toasts and tooltips.

## Empty state

What a screen shows when there is nothing to list yet, or a search finds nothing.

- Why: Use a short message plus one next action when a list is empty for a reason the person can act on. Write a different message for first use, no search results and no access. Do not leave a blank area, and do not show it before loading has finished: blank looks the same as broken.
- Should: Give each empty container a heading, one sentence of cause and one action, and keep empty, no-results and failed-to-load separate.
- Avoid: Do not show 'No data' on its own, or an empty state while loading or after an error.
- Check: Stub the list API with [], a 500 and a 3 s delay. [] shows text plus a button or link; the 500 shows different text with a retry; during the delay the empty message is not in the DOM. A search with no hits repeats the query and offers a way to clear it.
- But: Expert guidance and convention; no measured effect of better empty states was found. Illustrations are optional in all of these sources.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/empty-state-interface-design/), [Atlassian Design System](https://atlassian.design/components/empty-state/usage), [GitHub Primer](https://primer.style/product/ui-patterns/degraded-experiences/)

## Skeleton, spinner or progress bar

What to show while waiting: nothing, a grey outline of the page, a spinning mark, or a bar with a percentage.

- Why: Under 1 second show nothing. Use a skeleton for a full page or list whose layout is known, a spinner for one small part, and a progress bar beyond 10 seconds. Do not use a skeleton to make a slow page feel fast: the evidence for that is weak. Its safer benefit is keeping the layout still.
- Should: Pick by duration: nothing under 1 s, skeleton (known layout) or spinner (small area) from 1 to 10 s, progress with a way to cancel above 10 s.
- Avoid: Do not flash an indicator on fast responses, or use a skeleton whose shape differs from the result.
- Check: Throttle the API to 300 ms, 3 s and 15 s. At 300 ms no indicator is painted. At 3 s one appears, and the layout shift score when content replaces it adds less than 0.1. At 15 s there is a determinate bar or remaining time plus a cancel control. Loading state is exposed as text to assistive technology.
- But: Mixed evidence. Viget found skeletons worst; NN/g and Carbon say loading indicators such as skeletons help; the peer-reviewed 2018 paper is too small to settle it, and its statistics here come from a secondary review because the paper is paywalled. The Viget test used GIFs in a mobile task. The 1 s and 10 s limits are older, general response-time guidance.
- Sources: [Viget](https://web.archive.org/web/2023/https://www.viget.com/articles/a-bone-to-pick-with-skeleton-screens), [hosdocumentary.com](https://hosdocumentary.com/articles/psychology-of-waiting), [ACM PACM HCI (Crossref record)](https://api.crossref.org/works/10.1145/3735593), [Nielsen Norman Group](https://www.nngroup.com/articles/skeleton-screens/), [GitHub Primer](https://primer.style/product/ui-patterns/loading/)

## Optimistic update

The screen shows the result at once and confirms with the server afterwards.

- Why: Use for small, reversible actions that almost always succeed: like, star, rename, reorder. Do not use for payments, sending, deleting for good, permissions, or anything another person may have changed. If it fails, put the old value back and say so; a silent reversal looks like a bug.
- Consider: Update at once for reversible, low-risk actions, and on failure restore the old value with a message and a retry.
- Avoid: Do not show success before the server confirms payments, sends or permanent deletes.
- Check: Delay the API by 2 s: a toggle or star changes within 100 ms. Return a 500: the old state comes back and visible text explains it (role='status' or 'alert'). For payment and send actions, no success text appears before the response arrives.
- But: Evidence is practitioner convention. The 1-3% figure is the author's estimate, not data. No named design system or user study on when to use optimistic updates was found; the list of unsuitable actions is this guide's inference from reversibility.
- Sources: [React documentation](https://react.dev/reference/react/useOptimistic), [Smashing Magazine](https://www.smashingmagazine.com/2016/11/true-lies-of-optimistic-user-interfaces/), [Nielsen Norman Group](https://www.nngroup.com/articles/response-times-3-important-limits/)

## Error messages

Text that says what went wrong and how to fix it, placed where the problem is.

- Why: Put a field error next to its field, add a summary at the top of long forms, and use a page-level message when the whole request failed. Do not rely on colour alone, on a toast, or on a code. People fix errors fastest when the message is beside the thing to fix and their input is still there.
- Must: Say what happened and how to fix it, beside the field, keep the input, and link a summary to the fields in long forms.
- Avoid: Do not show only a red border, an error code, or a message that disappears.
- Check: Submit bad data: each invalid field has aria-invalid='true' and aria-describedby pointing at visible text; values are unchanged; the message is visible in greyscale; summary links move focus to the field. No raw status code or stack trace is the only text.
- But: Strong agreement among guidelines and standards. The GOV.UK summary suits page-by-page forms; for a 2-field form it is usually more than needed (inference).
- Sources: [GOV.UK Design System](https://design-system.service.gov.uk/components/error-summary/), [Nielsen Norman Group](https://www.nngroup.com/articles/errors-forms-design-guidelines/), [Nielsen Norman Group](https://www.nngroup.com/articles/error-message-guidelines/)

## Offline and partial failure

What the app shows when the network is gone or only one part of the page fails.

- Why: Keep the page and show a persistent notice when the network drops or a secondary part fails. Use a full error page only when the main content cannot load. Do not blank the whole screen, and do not show an empty list for data that exists: people think it was deleted.
- Should: Isolate failures to the affected section with a retry, and show a persistent offline notice that says what still works.
- Avoid: Do not replace a working page with a full-screen error because one request failed.
- Check: Set the browser offline: visible text mentions the connection within 5 s and stays; typed form input is kept. Block one secondary API: the other sections still render and the failed one has a retry button. Go online again: the notice clears without a reload.
- But: Vendor guidance only; no comparative study was found. Google's example uses a toast for going offline, which conflicts with guidance that important messages should not disappear.
- Sources: [web.dev (Google)](https://web.dev/articles/offline-ux-design-guidelines), [GitHub Primer](https://primer.style/product/ui-patterns/degraded-experiences/)

## No permission: hide, disable or explain

How to treat something a person is not allowed to see or use.

- Why: Hide controls a role can never use. Show content as read-only when it still helps. Explain and offer a request when someone opens a link they lack access to, or could reasonably get access. Do not leave a greyed-out control with no reason: people cannot tell a rule from a fault.
- Consider: Hide what a role can never do, show read-only what it may read, and give blocked pages a reason, an owner and a request action.
- Avoid: Do not show a disabled control with no reason, or a bare 403.
- Check: Log in as the lowest role: every disabled control has a visible or aria-describedby reason; opening a forbidden URL shows text that mentions access plus a link or button to request it; the API returns 403 or 404 for the same action.
- But: Sources differ on hiding against showing, and none measures it. Hiding hurts discovery; showing can clutter or reveal that something exists. UI treatment is not access control: the server must still refuse the request (engineering practice, not from these sources).
- Sources: [Emplifi Soul Design System](https://soul.emplifi.io/patterns/disabled-states/), [Smashing Magazine (Vitaly Friedman)](https://www.smashingmagazine.com/2024/05/hidden-vs-disabled-ux/), [IBM Carbon Design System](https://carbondesignsystem.com/patterns/empty-states-pattern/)

## Dialog, side panel or new page

Where to put a task that starts from the current screen.

- Why: Use a modal dialog for one short decision that must be made now, or before an action that cannot be undone. Use a side panel when people need the list behind it while viewing or editing one record. Use a page for long, multi-step or shareable work. Do not put complex forms in a modal: it covers what people need to look up.
- Should: Modal for a short decision, side panel for one record in context, page for long or shareable work; label the buttons with the action.
- Avoid: Do not open a modal from a modal, ask 'Are you sure?' for routine actions, or place a multi-step form in a modal.
- Check: Open each modal: role='dialog' with aria-modal='true' and an accessible name, focus inside, Tab stays inside, Escape closes and returns focus to the trigger. At most one modal is open. Flag modals with more than 5 fields (this guide's number) or a scrollbar at 1280x800. Destructive buttons name the action, not 'OK'.
- But: Design systems agree on keeping modals short. Side panel against page is mostly convention; no measured comparison was found.
- Sources: [U.S. Web Design System](https://designsystem.digital.gov/components/modal/), [Nielsen Norman Group](https://www.nngroup.com/articles/data-tables/), [Nielsen Norman Group](https://www.nngroup.com/articles/confirmation-dialog/), [W3C WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [W3C WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)

## Toast messages

A small message that slides in at a corner and usually goes away by itself.

- Why: Use only for low-stakes news that people can safely miss, such as 'Link copied'. Do not use for errors, for the only copy of important information, or for an action with a time limit such as Undo that has no other route. Anything that disappears will be missed by someone who is looking elsewhere, zoomed in, or slower to read.
- Should: Confirm results next to where the person acted; keep a toast for minor news, announced with role='status'.
- Avoid: Do not auto-dismiss errors or messages that contain a button or link.
- Check: Trigger a failed request: 15 s later the error is still visible. Any toast containing a button or link does not disappear on its own. Toast containers exist in the DOM with role='status' or aria-live before the text is inserted, and focus does not move.
- But: Sources disagree on whether to use toasts at all: Primer rejects them, Carbon and Atlassian allow them with limits. No study giving a safe number of seconds was found.
- Sources: [GitHub Primer (Accessibility)](https://primer.style/accessibility/toasts/), [Atlassian Design System](https://atlassian.design/components/flag/usage), [IBM Carbon Design System](https://carbondesignsystem.com/patterns/notification-pattern/), [W3C WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

## Tooltips

A short hint that appears when the pointer or keyboard focus rests on a control.

- Why: Use to name an icon button or show its shortcut on pointer devices. Do not use for anything needed to finish the task, for text with links or buttons, or as the only help on touch screens, where hover does not exist.
- Must: Use tooltips to repeat an icon's accessible name; put needed instructions on the page.
- Avoid: Do not put rules, errors, links or buttons in a tooltip.
- Check: Tab to every icon-only button: a tooltip appears on focus, Escape hides it without moving focus, the pointer can move onto it without it closing, and the button has an accessible name. No role='tooltip' element contains a focusable element.
- But: Good agreement between sources. The ARIA tooltip pattern is still marked as work in progress by its authors, so test with real screen readers.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/tooltip-guidelines/), [W3C WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html), [W3C WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/)
