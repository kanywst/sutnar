import { readFileSync } from 'node:fs';
import { join } from 'node:path';
/** @param {string} topic @returns {{topic:string, asOf:string, items:any[]}} */
export const load = (topic) => JSON.parse(readFileSync(join(process.cwd(), 'research', topic + '.json'), 'utf8'));
export const topics = ['history-early', 'history-late', 'companies', 'oss', 'oss-apps', 'principles', 'thinking', 'patterns', 'now', 'looks', 'anatomy', 'agents'];
/** @param {any[]} items @returns {[string, any[]][]} */
export const byGroup = (items) => [...Map.groupBy(items, (i) => i.group)];
