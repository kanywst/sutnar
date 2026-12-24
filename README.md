# sutnar

How web apps came to look the way they do, which design rules hold up when you check the evidence, and what is true in 2026. One set of sourced notes, read two ways: a visual site for people and a skill for AI coding agents.

**[Open the site](https://kanywst.github.io/sutnar/)** or [read it in Japanese](https://kanywst.github.io/sutnar/ja/).

[<img src="docs/screenshot.png" alt="The site's first screen: an email inbox dressed in the glossy style of 2006, above a row of 22 years from 1993 to 2026" width="100%">](https://kanywst.github.io/sutnar/)

## Who was Sutnar?

<img src="docs/sutnar-1934.jpg" alt="Black and white portrait of Ladislav Sutnar, 1934" width="240" align="right">

Ladislav Sutnar (1897–1976) was a Czech designer who made complicated things easy to look up.

He was born in Plzeň and ran the State School of Graphic Arts in Prague. In 1939 he came to New York to work on Czechoslovakia's World's Fair exhibition and stayed. From 1941 to 1960 he was art director of Sweet's Catalog Service, which published catalogs of building and industrial products. Working with the architect Knud Lönberg-Holm, he gave those catalogs tabs, icons, grids and a visual path from one level of detail to the next.

That is roughly the job of a web app's interface, decades before there was one. In 2002 the design historian Steven Heller wrote an essay about him called [Web Design Before the Internet](https://www.efimera.org/files/05_essy_heller.pdf). Heller also credits him with the parentheses around American area codes, as in (212). He was never credited for them at the time. They are this project's icon.

Two of his books, *Catalog Design* (1944) and *Catalog Design Progress* (1950), are about organising information so that people can find it again. This project tries to do the same for web design.

Photo: unknown photographer, *Světozor* 5/1934, public domain, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ladislav_Sutnar_1934.jpg). Biography: [Heller's essay](https://www.efimera.org/files/05_essy_heller.pdf) and [Wikipedia](https://en.wikipedia.org/wiki/Ladislav_Sutnar).

## What is on the site

| Page | What you can do there |
| --- | --- |
| [History](https://kanywst.github.io/sutnar/) | Switch one inbox between 22 years of style, where the HTML never changes, only the CSS. Ask one question by ten company rulebooks. Then watch ten open source front pages and eight open source apps change, in real screenshots. |
| [Principles](https://kanywst.github.io/sutnar/principles/) | See one order screen through 20 ways of thinking, from Bauhaus to calm technology. Then break 36 rules and fix them again. |
| [Patterns](https://kanywst.github.io/sutnar/patterns/) | Compare 30 choices side by side: sidebar or top bar, dialog or page, skeleton or spinner. |
| [2026](https://kanywst.github.io/sutnar/now/) | Pick from 22 looks, 14 layouts and 32 features of current products, see them on one app, and copy the brief. Trends, browser support and the law are below. |
| [Agents](https://kanywst.github.io/sutnar/agents/) | Get the skill, and run its audit on the page you are reading. |

## "Make it like this"

[<img src="docs/picker.png" alt="The picker: a sample order app on the left, tiles for 22 looks on the right" width="100%">](https://kanywst.github.io/sutnar/now/#make)

Pick a look, a layout and the features you want on the [2026 page](https://kanywst.github.io/sutnar/now/#make). The sample app changes as you pick. **Copy the brief** gives you text to paste into an agent, and the address keeps your choice so you can share it.

## Use it with an AI agent

```sh
npx skills add kanywst/sutnar
```

Or copy [`skills/design-web-ui`](skills/design-web-ui) into your agent's skills folder. The skill has the agent plan first, open only the reference files the screen needs, and then measure the rendered page. The audit runs in any browser tool, or from Node with Playwright:

```sh
node skills/design-web-ui/scripts/audit.mjs http://localhost:3000 1280 390 320
```

Agents that read the web can start at [`llms.txt`](https://kanywst.github.io/sutnar/llms.txt). The same notes are available as JSON under `/data/`, for example [`principles.json`](https://kanywst.github.io/sutnar/data/principles.json).

## How the notes are kept honest

There are 276 notes with 1,011 claims in [`research/`](research). Every claim has a URL and a word-for-word quote, and every note is written in English and Japanese. Where the evidence is weak or disputed, the note says so. `npm run quotes` opens the cited pages and checks that the quotes are still there.

The site, the skill's reference files, the JSON and `llms.txt` are all built from those files, so fix a fact in `research/` and nowhere else. [`research/SCHEMA.md`](research/SCHEMA.md) describes the format.

The notes age, so a [weekly check](.github/workflows/weekly.yml) looks for changed quotes, new browser support, dates that have come and notes that are due for a review. It keeps one issue open while there is something to do. [`docs/updating.md`](docs/updating.md) says how to work through it.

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
