<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Interaction and words

Targets, response time, signifiers, undo, labels and errors.

## Targets: big enough and close enough

Time to hit a target grows with distance and shrinks with size. 24 by 24 CSS px is the floor set by the standard; aim for about 44 for touch.

- Why: Fitts' law models pointing as a trade between distance and width, and fingers add their own imprecision on top.
- Must: Make pointer targets at least 24x24 CSS px everywhere and about 44x44 for touch-first controls; extend the hit area with padding.
- Avoid: Icon-only hit areas the size of the glyph, or a destructive action next to a common one.
- Check: For every a, button, input and [role=button] not inside a sentence: getBoundingClientRect() width and height >= 24, or a 24px circle on its centre intersects no other target or its circle. With pointer: coarse emulated, report targets under 44.
- But: This is one of the best supported laws in the field, but it predicts pointing time, not whether people notice or understand a control. The 2006 thumb study used small devices of its time, and px-to-mm conversion varies by device.
- Sources: [W3C](https://www.w3.org/TR/WCAG22/), [W3C WAI](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [Parhi, Karlson & Bederson / Microsoft Research (MobileHCI 2006)](https://www.microsoft.com/en-us/research/publication/target-size-study-for-one-handed-thumb-use-on-small-touchscreen-devices/), [Cockburn, Gutwin & Greenberg / CHI 2007](https://grouplab.cpsc.ucalgary.ca/grouplab/uploads/Publications/Publications/2007-PredictiveModelMenus.CHI.pdf)

## Answer within 0.1, 1 and 10 seconds

Acknowledge input within about 0.1 s, show progress after about 1 s, and show remaining work and a way out near 10 s.

- Why: Without a visible reaction people cannot tell whether the click registered, so they click again or leave.
- Should: Change something visible within 100 ms of every action; add an indicator past 1 s and progress plus cancel towards 10 s.
- Avoid: Silent waits, or a spinner that flashes for a fast response.
- Check: Throttle the network to Slow 4G. After click(), a MutationObserver or screenshot diff must show a change within 100ms. If the request lasts > 1s, assert [aria-busy=true], role=status or role=progressbar is present. If > 10s, assert a determinate indicator or a cancel control.
- But: These are order-of-magnitude guides going back to a 1968 paper by Robert Miller, not sharp thresholds. Nielsen's wording is 'about' each time.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/response-times-3-important-limits/)

## Make actions look like actions

A control needs a visible cue that it can be operated: an underline, a border, a fill, a familiar shape. The possibility of acting is useless if nobody sees it.

- Why: People decide where to click from what they perceive. Norman calls such a perceivable cue a signifier and says providing it is the designer's job.
- Should: Underline links in text, give buttons a visible boundary or fill, and style static text differently from both.
- Avoid: Hover-only cues, ghost text buttons for main actions, static text styled like a link.
- Check: For every interactive element, compare computed color, text-decoration, border and background with the surrounding text in the resting state: at least one must differ (not cursor alone). Conversely, no non-interactive element shares the link or button style.
- But: The 22% applies to finding one target on one page. NN/g says the slowdown for a full task would often be smaller. Flat style as such is not the fault; missing cues are.
- Sources: [Don Norman](https://jnd.org/signifiers-not-affordances/), [Nielsen Norman Group](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/)

## Prefer undo to 'Are you sure?'

Do the action at once and offer undo. Keep confirmation for things that cannot be reversed, and name exactly what will be lost.

- Why: A dialog seen many times is answered by habit, so it stops protecting anyone. Undo still works after the mistake has been made.
- Must: Make deletion reversible, with undo in place or a recoverable trash. If it cannot be reversed, confirm with the object's name and a verb button.
- Avoid: 'Are you sure?' with Yes/No, or confirming every routine action.
- Check: Trigger each destructive action: either an Undo control appears and restores the item (compare DOM/API before and after), or a dialog appears whose text contains the item name and whose confirm button is not 'OK' or 'Yes'. Undo must be keyboard reachable.
- But: The case for undo is expert argument; no controlled comparison was found. WCAG accepts either undo or confirmation. A short-lived toast is a weak undo: people who read slowly or use a screen reader can miss it.
- Sources: [Aza Raskin / A List Apart](https://alistapart.com/article/neveruseawarning/), [Nielsen Norman Group](https://www.nngroup.com/articles/confirmation-dialog/), [W3C](https://www.w3.org/TR/WCAG22/)

## Recognition over recall

Keep options, labels and earlier choices on screen. The commonest failure is a placeholder used as the only label.

- Why: Recognising an item is easier because the screen supplies cues that recall has to find in memory.
- Must: Put a persistent visible label above each field and keep hints outside the input.
- Avoid: Placeholder-only fields, icon-only navigation without text, codes the user must remember between screens.
- Check: Every input, select and textarea has a visible `<label for>` (or aria-labelledby pointing at visible text) after a value is typed. The accessible name must not come from placeholder alone. Icon-only buttons have an accessible name and, in navigation, visible text.
- But: The memory effect is well established in psychology, but the source used here is a practitioner summary. Showing everything at once is not the goal, because it costs scanning time.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/recognition-and-recall/), [W3C](https://www.w3.org/TR/WCAG22/), [GOV.UK Design System](https://design-system.service.gov.uk/components/text-input/)

## Follow conventions (Jakob's law)

People arrive with habits formed on other sites. Put common things where they are expected and spend originality on what is unique to your product.

- Why: Learned patterns transfer, so a familiar control has almost no learning cost.
- Should: Use native elements and common placement for navigation, search, sign-in, cart and form controls.
- Avoid: Renaming common features, or replacing native controls with custom ones for style alone.
- Check: The logo is a link to the home page. Search is input[type=search] or role=searchbox. Selects, checkboxes and dates are native elements or follow the ARIA APG keyboard pattern. Flag custom labels for home, search, cart, sign in and settings.
- But: It is called a law, but it is an argument from experience, not an equation or an experiment. It does not justify copying a harmful convention.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/end-of-web-design/), [Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/)

## Nielsen's ten heuristics as a review list

Ten broad rules for inspecting an interface: status, real-world language, control, consistency, error prevention, recognition, efficiency, minimalism, error recovery and help.

- Why: They were distilled from a set of real usability problems, so they work as reminders of where interfaces usually fail.
- Consider: After building a screen, go through the ten one by one and record each finding with its location and severity.
- Avoid: Citing a heuristic as proof, or reporting a score without findings.
- Check: For each heuristic output: pass, fail or not applicable, a CSS selector or screenshot region, and one sentence of evidence. At minimum automate #1 (visible change after each action), #3 (Escape and Cancel work in dialogs) and #9 (error text next to the field).
- But: They find candidate problems and do not prove that a design works. A pass from one reviewer, or from an AI agent, does not replace watching users.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/)

## Errors: what happened, how to fix it, where

Put the message next to the field, in text, saying what is wrong and what to do. Keep what the user typed.

- Why: The person is stuck at that moment. A specific instruction is the shortest way forward, while a code or a scolding tells them nothing.
- Must: Write '[what is wrong] + [what to do]' beside the field, link it with aria-describedby and aria-invalid, and add a summary for long forms.
- Avoid: 'Invalid', 'An error occurred', raw codes, colour only, or clearing the form.
- Check: Submit each field empty and malformed. Expect aria-invalid=true, aria-describedby pointing to visible text within 16px of the field, the typed value preserved, and text not matching /invalid|error occurred|0x|^please/i. No error may show before first blur or submit.
- But: The inline validation test was small and its figures come from a magazine article. Validating too early is hostile, so wait until the person leaves the field. The ban on 'please' is an English style rule; in Japanese, polite requests are normal.
- Sources: [W3C](https://www.w3.org/TR/WCAG22/), [GOV.UK Design System](https://design-system.service.gov.uk/components/error-message/), [Luke Wroblewski / A List Apart](https://alistapart.com/article/inline-validation-in-web-forms/)

## Buttons say what they do

Label a button with a verb and its object, so that it makes sense without the text around it.

- Why: People scan controls and skip the paragraph above them. 'OK' only has meaning if the question was read.
- Should: Use verb + object, 1-4 words, and keep the same word through the flow (Publish, then Published).
- Avoid: OK, Yes, Submit, Click here, or a label that differs from the page it opens.
- Check: List accessible names of all buttons and links. Flag /^(ok|yes|no|submit|click here|more|はい|いいえ|こちら|詳細)$/i. Duplicate names on one page must have the same destination or action. Dialog buttons read without the body must still state the outcome.
- But: This is expert consensus with testing behind the design systems, but no published experiment was found to quote. Common labels such as Next, Back and Undo are fine.
- Sources: [GOV.UK Design System](https://design-system.service.gov.uk/components/button/), [Nielsen Norman Group](https://www.nngroup.com/articles/ui-copy/)
