<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Forms

Labels, validation timing, structure, choosing a control, saving.

## Label placement and placeholders

Where a field's name goes: above it, beside it, or inside it as grey text that vanishes.

- Why: Put the label above the field in almost every form. Use labels beside the field only in wide, read-mostly settings pages. Do not use a placeholder as the label: it disappears on typing, so people cannot check what they entered.
- Must: Give every field a visible label above it and put format hints in text below the label.
- Avoid: Do not put labels, required formats or examples in placeholder text.
- Check: Every input, select and textarea has a label element (for/id) with visible text whose bottom edge is at or above the control's top edge. After typing a value, the field's name and format hint are still visible. Flag any field whose only name is its placeholder.
- But: The eye-tracking test is small and from 2006, and measured eye movement, not completion or errors. Floating labels, which shrink instead of vanishing, are not covered by these sources.
- Sources: [デジタル庁デザインシステム](https://design.digital.go.jp/dads/components/input-text/accessibility/), [GOV.UK Design System](https://design-system.service.gov.uk/components/text-input/), [Nielsen Norman Group](https://www.nngroup.com/articles/form-design-placeholders/), [UXmatters (Matteo Penzo)](https://www.uxmatters.com/mt/archives/2006/07/label-placement-in-forms.php)

## When to show a validation error

Errors can appear while typing, on leaving a field, or only after pressing submit.

- Why: Check on leaving a field when the format is hard to guess, such as passwords and usernames, and clear the error as soon as it is fixed. Check only on submit in short public forms with simple questions. Do not flag errors while someone is still typing: the entry is wrong only because it is unfinished.
- Should: Validate on blur once the field has content, clear the error the moment it is valid, and check everything again on submit.
- Avoid: Do not show an error on the first keystrokes or on an untouched field.
- Check: Type one character in an empty email field: no error text and no aria-invalid='true'. Blur: the error appears next to the field. Fix the value: the error is gone before blur. Tab through an empty field without typing: no error until submit.
- But: Sources disagree directly. Baymard, NN/g and Wroblewski favour checking when a field is complete; GOV.UK says wait until submit unless your research shows a benefit. The 2009 test covered one registration form, and most people ignored messages on easy questions.
- Sources: [A List Apart](https://alistapart.com/article/inline-validation-in-web-forms/), [Baymard Institute](https://baymard.com/blog/inline-form-validation), [GOV.UK Design System](https://design-system.service.gov.uk/patterns/validation/)

## One column, one page or several steps

How to lay out a form: one or more columns, and one page or a series of steps.

- Why: Use a single column by default. Split into steps when the task is rare or unfamiliar, or when early answers change later questions. Keep everything on one page when trained staff repeat the task many times a day. Do not use two independent columns: people miss fields.
- Should: Lay forms out in one column; use steps with progress and Back for rare, branching tasks.
- Avoid: Do not run two independent columns of fields, and do not lose answers when someone goes back.
- Check: Group visible controls by top offset: more than one control on a line is allowed only for related short pairs (expiry/CVC, postcode/city, day/month/year). In a multi-step form, press Back: earlier values are still filled in and the step position is shown in text.
- But: Baymard's evidence is from checkout forms and is qualitative. It accepts short related pairs, such as expiry date and security code, on one line. One question per page suits public services and can slow daily users down.
- Sources: [Baymard Institute](https://baymard.com/blog/avoid-multi-column-forms), [GOV.UK Design System](https://design-system.service.gov.uk/patterns/question-pages/), [GOV.UK Service Manual](https://www.gov.uk/service-manual/design/form-structure), [Nielsen Norman Group](https://www.nngroup.com/articles/wizards/)

## Radio buttons, select or combobox

Three controls for picking one option from a list.

- Why: Use radio buttons for up to about five options so all are visible. Use a select for about 6-15 known options. Use a searchable combobox above that. Do not use a dropdown when typing is faster, such as a birth year, or a combobox that has not been tested with a screen reader.
- Should: Choose by option count: radios up to 5, native select to about 15, tested combobox above that.
- Avoid: Do not hide 2-4 options in a select, or force scrolling through a long list with no search.
- Check: Count option elements in each select: flag fewer than 5 or more than 15. For a combobox: role='combobox' with aria-expanded, typing filters, arrow keys move, Enter selects, Escape closes.
- But: The numbers do not agree: NN/g and Baymard draw the lower line at 5, Baymard caps dropdowns at 10, USWDS starts comboboxes above 15. Treat them as ranges. A custom combobox is easy to get wrong for assistive technology.
- Sources: [Baymard Institute](https://baymard.com/blog/drop-down-usability), [U.S. Web Design System](https://designsystem.digital.gov/components/combo-box/), [GOV.UK Design System](https://design-system.service.gov.uk/components/select/)

## Date entry

Dates can be typed into fields or picked from a calendar.

- Why: Use typed day, month and year fields for dates people know, such as a birthday. Use a calendar for near dates where the weekday matters, or for ranges. Do not make a calendar the only way in: far dates take many clicks and some people prefer to type.
- Should: Use typed fields for known dates, and a calendar plus typing for scheduling.
- Avoid: Do not force calendar-only entry or a long year dropdown for a birth date.
- Check: Type a full date by keyboard only into every date field: it is accepted without opening the calendar. Birth-date fields have autocomplete bday or bday-day, bday-month and bday-year. The expected format is visible as text outside the field.
- But: These rules come from design-system research summaries without published numbers. Japanese era years are not covered by these sources and need their own testing.
- Sources: [GOV.UK Design System](https://design-system.service.gov.uk/components/date-input/), [U.S. Web Design System](https://designsystem.digital.gov/components/date-picker/), [Nielsen Norman Group](https://www.nngroup.com/articles/date-input/)

## Autosave or Save button

Changes can apply at once, or wait until the person presses Save.

- Why: Apply at once for a single toggle or a choice that takes effect visibly. Use a Save button for a group of related fields, for changes that affect others, and for anything reviewed before it goes live. Do not mix both in one form: nobody can tell what has already been saved.
- Should: Apply toggles immediately; give multi-field forms one Save button and a warning before leaving with unsaved changes.
- Avoid: Do not put a toggle that applies at once inside a form with a Save button.
- Check: No form contains both a submit button and a role='switch' that sends a request on change (watch the network log). Edit a field, then navigate away: a warning appears or the change is still there on return.
- But: This is design-system convention; no study measuring autosave against a Save button was found. Document editors that autosave with version history are a separate case these sources do not cover.
- Sources: [GitHub Primer](https://primer.style/product/ui-patterns/saving/), [Nielsen Norman Group](https://www.nngroup.com/articles/toggle-switch-guidelines/)

## Disabled submit buttons

A greyed-out submit button waits for a complete form, but does not say what is missing.

- Why: Keep submit enabled and explain what is missing when it is pressed. Disable only briefly, while a request is running, to stop a double send. Do not disable it because the form is incomplete: people cannot tell why, and keyboard users may not reach it.
- Should: Leave submit enabled, and on press show errors and move focus to them.
- Avoid: Do not use the disabled attribute to signal an incomplete form.
- Check: Load each form empty: the submit button has neither disabled nor aria-disabled='true' and is reachable with Tab. Click it: at least one visible error names a missing field, and focus moves to the summary or first invalid field. During a request, a second click sends no second request.
- But: Three design systems agree, but none publishes the numbers. Carbon still defines a disabled state for unmet prerequisites, with a warning notification as an option. If a system forces you to disable, the Digital Agency asks for the reason in text next to the button.
- Sources: [デジタル庁デザインシステム](https://design.digital.go.jp/dads/components/button/usage/), [GOV.UK Design System](https://design-system.service.gov.uk/components/button/), [Atlassian Design System](https://atlassian.design/components/button/usage), [デジタル庁デザインシステム](https://design.digital.go.jp/dads/components/button/accessibility/)
