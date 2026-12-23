export const base = '/sutnar/';
/** @param {string} lang @param {string} path */
export const href = (lang, path = '') => base + (lang === 'ja' ? 'ja/' : '') + path;
export const sections = [
  { key: 'history', path: '', en: 'History', ja: '歴史' },
  { key: 'principles', path: 'principles/', en: 'Principles', ja: '原則' },
  { key: 'patterns', path: 'patterns/', en: 'Patterns', ja: 'パターン' },
  { key: 'now', path: 'now/', en: '2026', ja: '2026年' },
  { key: 'agents', path: 'agents/', en: 'For agents', ja: 'Agent向け' },
];
const ui = {
  en: {
    skip: 'Skip to content', sources: 'Sources', caveat: 'But', why: 'Why', do: 'Do', avoid: 'Avoid', check: 'How to check', level: { must: 'Must', should: 'Should', consider: 'Consider' },
    strength: { primary: 'Primary source', study: 'Study', expert: 'Expert guidance', secondary: 'Secondary source' }, now: 'today', source: (n) => (n === 1 ? '1 source' : n + ' sources'),
    foot: 'Named after Ladislav Sutnar (1897–1976), who gave industrial catalogs the tabs, icons and visual cues that let people find things in them.', code: 'Source on GitHub', checked: 'Sources opened',
  },
  ja: {
    skip: '本文へ', sources: '出典', caveat: 'ただし', why: '理由', do: 'やること', avoid: '避けること', check: '確かめ方', level: { must: '必須', should: '推奨', consider: '検討' },
    strength: { primary: '一次資料', study: '調査・実験', expert: '専門家の指針', secondary: '二次資料' }, now: '現在', source: (n) => `出典 ${n}件`,
    foot: '名前は Ladislav Sutnar (1897–1976) から。工業カタログにタブやアイコンなどの目印を持ち込み、探しているものを見つけられるようにしたデザイナーです。', code: 'GitHub のソース', checked: '出典を開いた日',
  },
};
/** @param {string} lang @returns {any} */
export const t = (lang) => ui[lang];
