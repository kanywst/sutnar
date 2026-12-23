// The audit against two pages whose defects are known.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const code = readFileSync(new URL('../skills/design-web-ui/scripts/audit.js', import.meta.url), 'utf8');
const b = await chromium.launch();
const run = async (f) => { const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); await p.setContent(readFileSync(new URL(`fixtures/${f}.html`, import.meta.url), 'utf8')); return p.evaluate(code); };
const [bad, good] = await Promise.all([run('bad'), run('good')]);
await b.close();
const want = { 'text-contrast': 2, 'target-size': 4, 'field-label': 1, 'visible-label': 1, 'field-edge': 1, 'control-name': 1, 'image-alt': 1, 'page-lang': 1, 'zoom-blocked': 1, 'fake-button': 1, 'small-text': 1, 'line-length': 1, 'line-height': 1, 'vague-label': 1, 'field-font-size': 1, 'heading-skip': 1, 'sideways-scroll': 1, 'reduced-motion': 1, 'indigo-gradient': 1, 'emoji-icon': 3, eyebrow: 1, 'icon-card-row': 1 };
const got = Object.fromEntries(bad.findings.map((f) => [f.rule, f.count]));
let failed = 0;
const ok = (c, m) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); if (!c) failed++; };
for (const [k, n] of Object.entries(want)) ok(got[k] === n, `bad page: ${k} ${got[k] ?? 0} (want ${n})`);
for (const k of Object.keys(got)) if (!(k in want)) ok(false, `bad page: unexpected ${k} ${got[k]}`);
ok(good.findings.length === 0, `good page: no findings ${JSON.stringify(good.findings.map((f) => [f.rule, f.examples[0]]))}`);
// the runner must wait for rows drawn after load
const late = spawnSync('node', ['skills/design-web-ui/scripts/audit.mjs', new URL('fixtures/late.html', import.meta.url).href, '1280'], { encoding: 'utf8' });
const [seen] = JSON.parse(late.stdout);
ok(seen.summary.textElements === 21 && late.status === 1, `late page: ${seen.summary.textElements} text elements, exit ${late.status} (want 21, 1)`);
process.exitCode = failed ? 1 : 0;
