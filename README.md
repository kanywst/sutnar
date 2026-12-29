# sutnar

sutnar is a set of sourced notes on web app design: how web apps came to look the way they do, which design rules hold up against the evidence, and what is current in 2026. The same notes build a site for people and a skill for AI coding agents. It is named after the designer [Ladislav Sutnar](docs/ladislav-sutnar.md).

**[Open the site](https://kanywst.github.io/sutnar/)** or [read it in Japanese](https://kanywst.github.io/sutnar/ja/).

[<img src="docs/screenshot.png" alt="The site's first screen: an email inbox dressed in the glossy style of 2006, above a row of 22 years from 1993 to 2026" width="100%">](https://kanywst.github.io/sutnar/)

## What is on the site

| Page | Contents |
| --- | --- |
| [History](https://kanywst.github.io/sutnar/) | One inbox in 22 years of style, ten company rulebooks compared, and real screenshots of ten open source front pages and eight open source apps over time |
| [Principles](https://kanywst.github.io/sutnar/principles/) | One order screen seen through 20 ways of thinking, and 36 rules you can break and fix |
| [Patterns](https://kanywst.github.io/sutnar/patterns/) | 30 choices side by side, such as sidebar or top bar, dialog or page |
| [2026](https://kanywst.github.io/sutnar/now/) | 22 looks, 14 layouts and 32 features of current products, plus trends, browser support and the law |
| [Agents](https://kanywst.github.io/sutnar/agents/) | The skill and its page audit |

On the [2026 page](https://kanywst.github.io/sutnar/now/#make) you can pick a look, a layout and features, see them on a sample app, and copy the result as a brief for an agent.

[<img src="docs/picker.png" alt="The picker: a sample order app on the left, tiles for 22 looks on the right" width="100%">](https://kanywst.github.io/sutnar/now/#make)

## Use it with an AI agent

```sh
npx skills add kanywst/sutnar
```

Or copy [`skills/design-web-ui`](skills/design-web-ui) into your agent's skills folder. The skill includes an audit that measures a rendered page. It runs in any browser tool, or from Node with Playwright:

```sh
node skills/design-web-ui/scripts/audit.mjs http://localhost:3000 1280 390 320
```

Agents that read the web can start at [`llms.txt`](https://kanywst.github.io/sutnar/llms.txt). The notes are also available as JSON under `/data/`, for example [`principles.json`](https://kanywst.github.io/sutnar/data/principles.json).

## Sources and corrections

There are 276 notes with 1,011 claims in [`research/`](research). Every claim has a URL and a word-for-word quote, and notes say where the evidence is weak or disputed. The site, the skill's reference files, the JSON and `llms.txt` are built from those files, so correct a fact there. [`research/SCHEMA.md`](research/SCHEMA.md) describes the format.

A weekly check looks for changed quotes, new browser support and notes due for review. [`docs/updating.md`](docs/updating.md) says how to work through it.

## Work on it

```sh
npm install
npm run dev

npm run validate   # structure of the notes, demos and skill
npm run check      # types
npm run build      # regenerates the agent files, then builds the site
npm run preview -- --port 4331
npm test           # audit fixtures and browser tests, needs the preview
npm run quotes     # cited pages, needs the network
```

## Licence

[MIT](LICENSE) for the code and the notes. Quotes belong to their authors. Screenshots in `public/oss` and `public/oss-apps` belong to the projects shown and keep their own licences, named under each picture and in `research/oss.json` and `research/oss-apps.json`.
