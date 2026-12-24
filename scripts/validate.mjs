// Structure checks on research/*.json, the demos and the skill. No network.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { eras } from '../src/lib/eras.mjs';
import principles from '../src/demos/principles.mjs';
import patterns from '../src/demos/patterns.mjs';
import now from '../src/demos/now.mjs';
import { screens } from '../src/lib/thinking.mjs';
import { layouts } from '../src/lib/layouts.mjs';
import { features } from '../src/lib/features.mjs';
import { vars, LAYOUT, PLAN } from '../src/lib/looks.mjs';
const root = new URL('../', import.meta.url), bad = [];
const say = (c, m) => c || bad.push(m);
const both = (o, w) => say(o?.en?.trim() && o?.ja?.trim(), `${w}: needs en and ja`);
const all = {}; const seen = new Set(); let claims = 0;
for (const f of readdirSync(new URL('research/', root)).filter((f) => f.endsWith('.json'))) {
  const d = JSON.parse(readFileSync(new URL('research/' + f, root), 'utf8')); all[f.slice(0, -5)] = d.items;
  say(/^\d{4}-\d\d-\d\d$/.test(d.asOf), `${f}: asOf`);
  for (const i of d.items) {
    const w = `${f} ${i.id}`;
    say(/^[a-z0-9-]+$/.test(i.id) && !seen.has(i.id), `${w}: id missing or repeated`); seen.add(i.id);
    both(i.title, w + ' title'); both(i.summary, w + ' summary'); both(i.why, w + ' why');
    if (i.caveat?.en || i.caveat?.ja) both(i.caveat, w + ' caveat');
    if (i.rule) { both(i.rule.do, w + ' rule.do'); if (i.rule.avoid?.en || i.rule.avoid?.ja) { both(i.rule.avoid, w + ' rule.avoid'); say(!/^(do not|don.t|never|avoid)\b/i.test(i.rule.avoid.en) && !/(ください|ようにします)。$/.test(i.rule.avoid.ja), w + ': avoid is a double negative'); } say(['must', 'should', 'consider'].includes(i.rule.level), w + ': level'); }
    say(i.claims?.length, w + ': no claims');
    for (const c of i.claims ?? []) { claims++; both(c.text, w + ' claim'); say(/^https?:\/\/\S+$/.test(c.url), `${w}: url ${c.url}`); say(c.quote?.trim(), w + ': quote'); say(['primary', 'study', 'expert', 'secondary'].includes(c.strength), `${w}: strength ${c.strength}`); }
    for (const s of JSON.stringify([i.title, i.summary, i.why, i.caveat, i.rule]).match(/\p{Extended_Pictographic}/gu) ?? []) say(/[©®™↔→←✓✦]/.test(s), `${w}: emoji ${s}`);
  }
}
const ids = (t) => all[t].map((i) => i.id);
for (const [t, m] of [['principles', principles], ['patterns', patterns]]) for (const i of ids(t)) say(m[i], `${t}: no demo for ${i}`);
for (const [t, m] of [['principles', principles], ['patterns', patterns], ['now', now]]) for (const k of Object.keys(m)) say(ids(t).includes(k), `demo ${k} has no note in ${t}`);
for (const t of ['oss', 'oss-apps']) for (const i of all[t] ?? []) for (const s of i.shots) { const w = `${i.id} ${s.year}`; say(existsSync(new URL('public/' + s.src, root)), w + ': picture missing'); both(s.alt, w + ' alt'); both(s.note, w + ' note'); say(s.author && s.license && /^https?:/.test(s.licenseUrl) && /^https?:/.test(s.source), w + ': credit incomplete'); }
const t2 = (en) => en, screensOf = screens(t2), feats = features(t2), lays = layouts(t2);
for (const i of ids('thinking')) say(screensOf[i], `thinking: no screen for ${i}`);
for (const i of all.looks) { both(i.brief, i.id + ' brief'); say(/^--bg:#[0-9a-f]{6};/i.test(vars(i)), i.id + ': tokens'); }
for (const i of all.anatomy) { const k = i.id.replace(/^(layout|feature)-/, ''); both(i.brief, i.id + ' brief'); say(i.group === 'layout' ? lays[LAYOUT[k] ?? k] && PLAN[k] : feats[k], i.id + ': not drawn'); for (const p of i.pairs) say(seen.has(p), `${i.id}: pairs with unknown ${p}`); }
const css = readFileSync(new URL('src/styles/eras.css', root), 'utf8'), hist = [...ids('history-early'), ...ids('history-late')];
for (const e of eras) { say(hist.includes(e.id), `era ${e.key}: no note ${e.id}`); say(css.includes(`.app[data-era="${e.key}"]`), `era ${e.key}: no styles`); }
const skill = readFileSync(new URL('skills/design-web-ui/SKILL.md', root), 'utf8');
const desc = skill.match(/^description: (.+)$/m)[1];
say(desc.length <= 1024, `skill description is ${desc.length} characters, limit 1024`); say(skill.split('\n').length < 500, 'SKILL.md is over 500 lines'); say(skill.length / 4 < 5000, 'SKILL.md is over 5,000 tokens');
for (const r of skill.match(/references\/[\w-]+\.md/g)) say(readdirSync(new URL('skills/design-web-ui/references/', root)).includes(r.split('/')[1]), `SKILL.md points at a missing ${r}`);
const readme = readFileSync(new URL('README.md', root), 'utf8');
say(readme.includes(`${seen.size} notes with ${claims.toLocaleString('en')} claims`), `README.md should say ${seen.size} notes with ${claims.toLocaleString('en')} claims`);
for (const [t, m, w] of [['looks', '', 'looks'], ['anatomy', 'layout', 'layouts'], ['anatomy', 'feature', 'features'], ['thinking', '', 'ways of thinking']]) { const c = all[t].filter((i) => !m || i.group === m).length; say(readme.includes(`${c} ${w}`), `README.md should say ${c} ${w}`); }
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`${seen.size} notes, ${claims} claims, ${eras.length} eras, ${Object.keys({ ...principles, ...patterns, ...now }).length} demos: ok`);
