// research/*.json -> what agents read:
//   skills/design-web-ui/references/*.md   committed, so the skill can be installed from the repo
//   public/data/*.json, public/md/*.md, public/llms.txt   built for the site, not committed
// --check fails if the committed references are out of date.
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { eras } from '../src/lib/eras.mjs';
const root = new URL('../', import.meta.url);
const load = (t) => JSON.parse(readFileSync(new URL(`research/${t}.json`, root), 'utf8'));
const topics = ['history-early', 'history-late', 'companies', 'oss', 'oss-apps', 'principles', 'thinking', 'patterns', 'now', 'looks', 'anatomy', 'agents'];
const d = Object.fromEntries(topics.map((t) => [t, load(t)]));
const pick = (t, ...g) => d[t].items.filter((i) => g.includes(i.group));
const links = (i) => [...new Map(i.claims.map((c) => [c.url, c])).values()].map((c) => `[${(c.publisher || c.sourceTitle || new URL(c.url).hostname).replace(/[[\]]/g, '')}](${c.url})`).join(', ');
// bare HTML tags would vanish when the Markdown is rendered
const tags = (s) => s.replace(/`[^`]*`|<\/?[a-z][a-z0-9]*(?: [^<>]*)?>/g, (m) => (m[0] === '`' ? m : '`' + m + '`'));
const rule = (i) => [
  `## ${i.title.en}`, '', i.summary.en, '',
  ...(i.why?.en ? [`- Why: ${i.why.en}`] : []),
  ...(i.rule ? [`- ${{ must: 'Must', should: 'Should', consider: 'Consider' }[i.rule.level]}: ${i.rule.do.en}`, ...(i.rule.avoid?.en ? [`- Avoid: ${i.rule.avoid.en}`] : []), ...(i.rule.check?.en ? [`- Check: ${i.rule.check.en}`] : [])] : []),
  ...(i.caveat?.en ? [`- But: ${i.caveat.en}`] : []),
  `- Sources: ${links(i)}`, '',
].join('\n');
// catalogue entries: picked by id, so the id comes first
const entry = (i) => [
  `## ${i.title.en} (${i.id})`, '', i.summary.en, '', ...(i.question ? [`- Ask: ${i.question.en}`] : []), `- Brief: ${i.brief.en}`,
  ...(i.tokens ? [`- Tokens: \`${JSON.stringify(i.tokens).replaceAll('`', '')}\``] : []),
  ...(i.fits ? [`- Suits: ${i.fits.en}`, `- Not for: ${i.unfit.en}`] : []),
  `- Do: ${i.rule.do.en}`, ...(i.rule.avoid?.en ? [`- Avoid: ${i.rule.avoid.en}`] : []), ...(i.rule.check?.en ? [`- Check: ${i.rule.check.en}`] : []),
  ...(i.costNote ? [`- Work: ${i.cost}. ${i.costNote.en}`] : []), ...(i.pairs?.length ? [`- Goes with: ${i.pairs.join(', ')}`] : []),
  ...(i.trend && i.trend !== 'unknown' ? [`- Trend: ${i.trend}`] : []), ...(i.caveat?.en ? [`- But: ${i.caveat.en}`] : []),
  ...(i.aliases?.length ? [`- Also called: ${i.aliases.join(', ')}`] : []), ...(i.examples ? [`- Seen in: ${i.examples.map((e) => `[${e.name}](${e.url})`).join(', ')}`] : []), `- Sources: ${links(i)}`, '',
].join('\n');
const doc = (title, intro, items, f = rule) => `<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->\n\n# ${title}\n\n${intro}\n\n${tags(items.map(f).join('\n'))}`.trimEnd() + '\n';
const asOf = d.now.asOf;
const history = [...d['history-early'].items, ...d['history-late'].items];
const era = (e) => { const i = history.find((n) => n.id === e.id); return [`## ${e.year}: ${i.title.en}`, '', i.summary.en, '', `- Rebuild it: ${i.visual.en}`, `- Why it looked so: ${i.why.en}`, ...(i.caveat?.en ? [`- But: ${i.caveat.en}`] : []), `- Working CSS: [eras.css](https://github.com/kanywst/sutnar/blob/main/src/styles/eras.css), \`data-era="${e.key}"\``, `- Sources: ${links(i)}`, ''].join('\n'); };
const files = {
  'layout-and-type': doc('Layout and type', 'Grouping, hierarchy, spacing, density, type and Japanese typesetting.', pick('principles', 'perception', 'layout', 'type')),
  'colour-and-motion': doc('Colour and motion', 'Contrast, colour roles, dark mode, duration and reduced motion.', pick('principles', 'colour', 'motion')),
  'interaction-and-words': doc('Interaction and words', 'Targets, response time, signifiers, undo, labels and errors.', pick('principles', 'interaction', 'words')),
  myths: doc('Rules that failed the check', 'Popular rules whose source does not say what people claim. Do not justify a design with them.', pick('principles', 'myth')),
  'navigation-and-data': doc('Navigation and data', 'Which pattern to use for moving around and for showing records.', pick('patterns', 'navigation', 'data')),
  forms: doc('Forms', 'Labels, validation timing, structure, choosing a control, saving.', pick('patterns', 'input')),
  'states-and-overlays': doc('States and overlays', 'Empty, loading, optimistic, error, offline and permission states. Dialogs, toasts and tooltips.', pick('patterns', 'state', 'overlay')),
  'ai-features': doc('AI features in an interface', 'Chat or embedded, streaming, sources, approval and uncertainty.', pick('patterns', 'ai')),
  'browser-support': doc(`Browser support as of ${asOf}`, `CSS and HTML features that change how a UI is built, checked on ${asOf}. If today is more than three months later, check <https://webstatus.dev> before relying on it.`, pick('now', 'platform')),
  'standards-and-trends': doc(`Standards, measurements and trends as of ${asOf}`, 'What accessibility law and standards ask for, what the web measures like, and which trends have numbers behind them.', pick('now', 'standard', 'measured', 'trend')),
  'generated-ui-faults': doc('Faults common in generated UI', 'What goes wrong when a model designs, and how to detect each one.', pick('agents', 'failure', 'evidence')),
  looks: doc(`Looks of current web apps as of ${d.looks.asOf}`, 'Pick one look. Its brief and tokens are enough to build with; the check line says how to test the result.', d.looks.items, entry),
  'layouts-and-features': doc(`Layouts and features of current web apps as of ${d.anatomy.asOf}`, 'Pick one layout, then only the features the task needs. "Goes with" lists ids that work together.', d.anatomy.items, entry),
  'ways-of-thinking': doc('Ways of thinking about a design', 'Each one asks its own question of a screen. Use one or two when a design feels arbitrary, or to argue with a first draft.', d.thinking.items, entry),
  'platform-rulebooks': doc('Platform rulebooks compared', 'How ten published rulebooks from companies word, order and colour the same delete dialog.', d.companies.items),
  'open-source-sites': doc('How open source projects introduce themselves', 'What the front page of each project showed first, year by year, and why it changed. For a landing page of a tool or library.', d.oss.items, (i) => rule(i).replace('\n- Why:', '\n' + i.shots.map((s) => `- ${s.year}: ${s.firstScreen.en}. ${s.note.en}`).join('\n') + '\n- Why:')),
  'open-source-apps': doc('How open source apps changed their screens', 'What moved in the interface of long-lived apps, version by version, and how users took it. For redesigning an app that already has users.', d['oss-apps'].items, (i) => rule(i).replace('\n- Why:', '\n' + i.shots.map((s) => `- ${s.year}: ${s.note.en}`).join('\n') + '\n- Why:')),
  eras: doc('How each era looked', 'Values for rebuilding a period look. Each entry says which values are documented and which are approximate.', eras, era),
};
const skill = new URL('skills/design-web-ui/references/', root);
if (process.argv.includes('--check')) {
  const stale = Object.entries(files).filter(([n, s]) => !existsSync(new URL(n + '.md', skill)) || readFileSync(new URL(n + '.md', skill), 'utf8') !== s).map(([n]) => n);
  if (stale.length) { console.error('out of date, run npm run agent:', stale.join(', ')); process.exit(1); }
  console.log(`${Object.keys(files).length} reference files up to date`);
} else {
  mkdirSync(skill, { recursive: true });
  for (const p of ['public/data/', 'public/md/']) { rmSync(new URL(p, root), { recursive: true, force: true }); mkdirSync(new URL(p, root), { recursive: true }); }
  for (const [n, s] of Object.entries(files)) { writeFileSync(new URL(n + '.md', skill), s); writeFileSync(new URL(`public/md/${n}.md`, root), s); }
  for (const t of topics) writeFileSync(new URL(`public/data/${t}.json`, root), JSON.stringify(d[t]));
  const B = 'https://kanywst.github.io/sutnar/';
  writeFileSync(new URL('public/llms.txt', root), `# sutnar\n\n> Web app design from sourced notes: history since 1993, principles checked against their papers, UI patterns with evidence, and the state of the web on ${asOf}. English and Japanese. Every claim has a URL and a quote.\n\n## Rules\n\n${Object.entries(files).map(([n, s]) => `- [${s.match(/^# (.+)$/m)[1]}](${B}md/${n}.md): ${s.split('\n')[4]}`).join('\n')}\n\n## Data\n\n${topics.map((t) => `- [${t}.json](${B}data/${t}.json): ${d[t].items.length} notes with claims, quotes and Japanese text`).join('\n')}\n\n## Skill\n\n- [SKILL.md](https://raw.githubusercontent.com/kanywst/sutnar/main/skills/design-web-ui/SKILL.md): the workflow that uses these files\n- [audit.js](https://raw.githubusercontent.com/kanywst/sutnar/main/skills/design-web-ui/scripts/audit.js): measures a rendered page in any browser tool\n`);
  console.log(Object.entries(files).map(([n, s]) => `${n} ${Math.round(s.length / 4)} tokens`).join('\n'));
}
