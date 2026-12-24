# Research file format

Each file is `research/<topic>.json`: `{"topic": "...", "asOf": "2026-12-24", "items": [Item], "openQuestions": ["..."]}`.

```jsonc
// Item
{
  "id": "kebab-case-unique",
  "group": "topic-specific group name",
  "title":   {"en": "", "ja": ""},
  "period":  {"start": 2013, "end": 2016},      // history items only; end null = ongoing
  "summary": {"en": "", "ja": ""},               // 1-2 plain sentences each
  "why":     {"en": "", "ja": ""},               // the cause: why it appeared / why it works
  "claims": [{
    "text": {"en": "", "ja": ""},                // one checkable fact
    "url": "https://...",                        // the page that says so, opened by you
    "sourceTitle": "", "publisher": "", "date": "YYYY-MM or YYYY-MM-DD or null",
    "quote": "verbatim, contiguous, 5-25 words copied from that page, original language",
    "strength": "primary | study | expert | secondary"
  }],
  "caveat":  {"en": "", "ja": ""},               // where it is wrong, contested or overused; "" if none
  "visual":  {"en": ""},                         // how to SHOW it with live HTML/CSS: concrete colours, sizes, fonts, layout
  "rule": {                                       // omit if it does not turn into an instruction
    "do": {"en": "", "ja": ""},
    "avoid": {"en": "", "ja": ""},
    "check": {"en": ""},                         // how an agent can test it, with a number where a source gives one
    "level": "must | should | consider"          // must only for standards or strong evidence
  }
}
```

Extra fields

- Catalogue notes (`looks`, `anatomy`): `brief` (en, ja: what to tell an agent), `fits` and `unfit` (en, ja), `examples` (`name`, `url`, `seen`, `what`), `aliases`, `trend` (`rising`, `steady`, `fading` or `unknown`; needs a claim unless unknown). `looks` also has `tokens`, which become the CSS variables in `src/lib/looks.mjs`. `anatomy` also has `cost`, `costNote` and `pairs` (ids that go together), and every id must be drawn in `src/lib/layouts.mjs` or `src/lib/features.mjs`.
- `thinking`: `question`, `people`, `read`, `brief`, and a screen in `src/lib/thinking.mjs` with the same id.
- `oss`, `oss-apps`: `shots` (`year`, `src` under `public/`, `width`, `height`, `alt`, `note`, `firstScreen`, `version`, `source`, `author`, `license`, `licenseUrl`).

Rules

- Never write from memory: every claim has a URL you opened and a quote that is really on that page. Cannot find a source: leave the claim out and note it in `openQuestions`.
- Prefer the spec, the original paper, the original announcement or the maker's own post over blog round-ups.
- `strength`: primary = spec / original announcement / the maker; study = experiment or measured data; expert = named practitioner or NN/g-style guidance; secondary = press or retrospective.
- Popular "laws" often overstate the paper behind them. Check the paper and put the gap in `caveat`.
- Japanese is natural plain です・ます prose, not a literal translation. No emoji. Neither language uses hype words.
- Valid JSON (check with `python3 -m json.tool`). Do not touch any other file.
