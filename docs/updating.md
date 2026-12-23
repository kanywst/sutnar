# Keeping the notes current

Design trends and browser support go out of date in weeks, history in years. A workflow looks for drift every Monday and keeps one issue, "Keep the notes current", up to date. It never edits a note. Someone, or an agent, has to read the source first.

## What the workflow looks at

| Check | Where it is set |
| --- | --- |
| Topics that have gone too long without a review | `maxAgeDays` in `scripts/watch.json` |
| Dates to come back on, such as a law or a standard | `dates` in `scripts/watch.json` |
| Quotes that are no longer on the cited page, including browser support status | `scripts/verify-quotes.mjs` |
| Features that reached every browser since the last check | webstatus.dev |
| New posts from browser makers, standards bodies and product changelogs | `feeds` in `scripts/watch.json` |

Run it yourself with `npm run quotes -- --fresh`, then `npm run drift`.

## Working through the issue

1. Changed quotes first. Open the page. If it moved, change `url`. If the fact changed, change the claim, the quote and every sentence that leaned on it, in English and Japanese.
2. Browser support. Update the claim's quote, the numbers in `data` and the wording. A feature that becomes widely available may move a rule from "consider" to "should".
3. New posts. Skim the titles. Most need nothing. A new edition of a survey, a law, a design system release or a redesign of a well-known product usually does.
4. Looks and features. Open the products listed in `examples` again and update `seen`. Look at ten products launched since the last check. Add a look only when three unrelated products share it. Change `trend` to "fading" instead of deleting: people still ask for old looks by name.
5. History. Once a year, ask whether the current look is a new era. If so, add a note, an entry in `src/lib/eras.mjs` and its styles in `src/styles/eras.css`.
6. Set the topic's `asOf` to today, but only after going through the whole topic. That date is shown on the site and restarts the clock.

## Before pushing

```sh
npm run validate
npm run quotes
npm run build
npm run preview -- --port 4331   # in another terminal
npm test
```

`npm run build` also rewrites the skill's reference files. Commit them with the notes: the deploy fails if they are out of date.
