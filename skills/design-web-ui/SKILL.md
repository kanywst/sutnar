---
name: design-web-ui
description: Design, build, restyle or review a web interface (app screen, dashboard, form, table, site page) from sourced rules, then measure the rendered page. Use before writing markup or CSS for a new screen, when asked to make a UI look better, less generic or less AI-generated, when choosing between UI patterns (sidebar or top bar, dialog or page, skeleton or spinner, inline validation timing), when the UI is in Japanese, when someone picks a look, layout or feature ("make it like this", ids such as look-warm-paper), or when asked to recreate the look of a past era of the web.
license: MIT
compatibility: The audit script needs a browser the agent can run JavaScript in (Playwright, Chrome DevTools or similar). Everything else is plain text.
---

# Design a web UI

Every rule in `references/` carries its source and its limits. "But" lines say where the evidence is thin or disputed: treat those rules as defaults, not laws.

## Steps

1. **Read what exists.** Look for a DESIGN.md, design tokens, a component library and the current CSS. If there is a design, extend it. Do not replace fonts, colours or layout that nobody asked you to change.
2. **Write a short plan before any code.** Name the user, the one task this screen serves, and the real content it shows. Then list 4 to 6 colours with a job each, the type roles, and the layout in one sentence. Test the plan: if it would suit a different product equally well, it came from defaults. Change it.
3. **Pick patterns on purpose.** Open only the reference files this screen needs, usually two to four. State the choice and the reason in one line each.
4. **Build with real content.** Include the empty, loading, error and no-permission states, not only the full one.
5. **Measure the rendered page** at 1280, 390 and 320px wide. Run the audit below, then look at a screenshot yourself. Do both for every state you built: empty, loading, error and a failed save break layouts that look fine when full.
6. **Fix one finding at a time,** worst first, and measure again. If a round makes the numbers worse, go back to the version before it. Stop after three rounds. If the audit finds nothing, the screenshots are your list: check alignment, crowding, odd line breaks and what the eye meets first. Then re-run the project's functional tests, because visual fixes can break behaviour.
7. **Report what you measured:** the counts before and after, what you left and why, and what the script cannot see.

A brief copied from the picker at <https://kanywst.github.io/sutnar/now/#make> already contains the look, layout and features. Take it as step 2, fill in the user and the task, and finish with its check lines.

## Which file to open

| Working on | Open |
| --- | --- |
| Spacing, alignment, hierarchy, type, Japanese text | `references/layout-and-type.md` |
| Palette, contrast, dark mode, animation | `references/colour-and-motion.md` |
| Buttons, targets, feedback, labels, error wording | `references/interaction-and-words.md` |
| Menus, tabs, tables, filters, charts | `references/navigation-and-data.md` |
| Forms, validation, saving | `references/forms.md` |
| Empty, loading, offline, permission, dialogs, toasts | `references/states-and-overlays.md` |
| Chat, streaming, citations, agent approval | `references/ai-features.md` |
| Which CSS and HTML features are safe to use | `references/browser-support.md` |
| Accessibility law and standards, 2026 trends | `references/standards-and-trends.md` |
| The page looks generic, or you are reviewing generated UI | `references/generated-ui-faults.md` |
| Someone cites 7±2, the golden ratio, three clicks | `references/myths.md` |
| Someone wants a certain look, or names a product to resemble | `references/looks.md` (long: search it for the `look-` id, the product or the style name) |
| Choosing the shape of an app screen, or a feature such as peek, undo or an AI side chat | `references/layouts-and-features.md` (long: search it for the `layout-` or `feature-` id) |
| The design feels arbitrary, or you need a second opinion on a draft | `references/ways-of-thinking.md` |
| Confirming a delete, button order, how platforms differ | `references/platform-rulebooks.md` |
| The front page of a library, tool or open source project | `references/open-source-sites.md` |
| Redesigning an app that already has users | `references/open-source-apps.md` |
| "Make it look like 1996 / Windows 8 / iOS 7" | `references/eras.md` (long: search it for the year and read that section) |

## The floor

These hold whatever the style. The audit measures contrast, target size, names, field edges, language, zoom and sideways scrolling. Check the rest yourself.

- Text contrast 4.5:1, or 3:1 from 24px (18.66px bold). Control borders and meaningful icons 3:1.
- Targets at least 24 by 24 CSS px, or spaced so 24px circles do not touch. Aim for 44 on touch screens.
- Every field has a visible label. A placeholder is not one.
- Every icon-only control has an accessible name. Everything clickable works from the keyboard, with a visible focus ring.
- No meaning by colour alone.
- No sideways scrolling at 320px. Zoom stays enabled.
- Motion that slides or zooms is removed under `prefers-reduced-motion`.
- `html` has the right `lang`. Japanese body text: line height 1.5 to 2.0, about 40 characters a line at most.

## Tables on a phone

- Keep the table if two or three columns answer the question, and move the rest behind the row.
- Otherwise turn each row into a block: the name first, then the state, then the action. Setting `display` on table parts [has removed their table roles in some browsers](https://adrianroselli.com/2018/02/tables-css-display-properties-and-aria.html), so test with the accessibility tree or use a list.
- Put a failed save next to the row it belongs to, in space that does not push the other cells.

## The audit

With a browser tool, open the page and evaluate the whole of `scripts/audit.js`. It returns JSON and changes nothing on the page.

With Node and Playwright in the project:

```sh
node <this skill>/scripts/audit.mjs http://localhost:3000 "http://localhost:3000/?state=error" 1280 390 320
```

The Node version waits for late content. With a browser tool, wait until the real content is on screen first, and compare `textElements` with what you see.

`summary` counts rules, not places. Each finding's `count` says how many elements broke it.

- `fail` breaks a standard. Fix it.
- `warn` breaks guidance. Fix it or say why not.
- `look` marks habits common in generated pages. One alone means little. Three together means step 2 was skipped.
- `contrastNotMeasured` counts text over images, gradients and transparency. Check those by eye or by sampling a screenshot.
- `ignoredRegions` counts parts marked `data-audit-ignore`. That attribute is for deliberate bad examples, never for making a finding go away.
- `notChecked` lists what no script here can see. Zero findings does not mean the design is good.
