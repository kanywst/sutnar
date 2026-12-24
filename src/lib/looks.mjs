// A look's tokens (research/looks.json) as the CSS variables that src/styles/catalog.css reads.
const LOCAL = { 'JetBrains Mono': 1, 'Source Serif 4': 1, Nunito: 1, 'DM Sans': 1, Inter: 1, 'Noto Sans JP': 1 };
const fam = (s) => s.replace(/"?(JetBrains Mono|Source Serif 4|Nunito|DM Sans|Inter|Noto Sans JP)"?(?=,|$)/g, (_, n) => (LOCAL[n] ? `'${n} Variable', ` : '') + `'${n}'`).replaceAll('"', "'");
const PAD = { compact: '6px', regular: '10px', roomy: '14px' };
const PIXEL = { 'look-retro-desktop': "'Pixelify Sans', " };
/** @param {any} look */
export function vars(look) {
  const k = look.tokens, bw = k.border === 'none' ? '0px' : k.border.split(' ')[0], dark = k.scheme === 'dark' || parseInt(k.bg.slice(1, 3), 16) < 60;
  const line = k.border === 'none' ? k.line : k.border.split(' ').slice(2).join(' ');
  const v = { bg: k.bg, surface: k.surface, ink: k.ink, muted: k.muted, accent: k.accent, on: k.onAccent, line, font: fam(k.font), hfont: (PIXEL[look.id] ?? '') + fam(k.headingFont), r: k.radius + 'px', sh: k.shadow, pad: PAD[k.density], bw, late: dark ? '#ff8f85' : '#b3261e', edge: dark ? '#ffffff40' : line };
  return Object.entries(v).map(([a, b]) => `--${a}:${b}`).join(';');
}
export const LAYOUT = { 'sidebar-inset': 'sidebar', 'calendar-timeline': 'calendar', grid: 'spreadsheet' };
// 40 by 26 plans of the layouts: x,y,w,h per block, "!" marks the block that holds the work.
export const PLAN = {
  'sidebar-inset': '0,0,9,26 !11,2,27,22', 'list-detail': '0,0,14,26 !16,0,24,26', 'three-pane': '0,0,7,26 9,0,10,26 !21,0,19,26', canvas: '!3,4,10,7 !17,10,10,7 !29,3,8,6 14,23,12,3', 'chat-document': '0,0,15,20 0,22,15,4 !17,0,23,26',
  board: '0,0,12,26 !14,0,12,18 !28,0,12,11', 'calendar-timeline': '0,0,9,8 !10,0,9,8 0,9,9,8 10,9,9,8 !20,9,9,8 20,0,9,8 30,0,10,8 30,9,10,8 0,18,9,8 10,18,9,8 20,18,9,8 !30,18,10,8', dashboard: '0,0,12,8 14,0,12,8 28,0,12,8 !0,10,26,16 28,10,12,16',
  feed: '!11,0,18,11 !11,13,18,13', document: '0,0,8,26 !14,0,22,5 !14,8,22,2 !14,12,22,2 !14,16,22,2 !14,20,14,2', grid: '0,0,40,4 0,6,6,20 !8,6,9,5 8,13,9,5 8,20,9,5 19,6,9,5 19,13,9,5 19,20,9,5 30,6,10,5 30,13,10,5 30,20,10,5', map: '!0,0,40,26 3,3,12,20', wizard: '0,0,40,2 !10,7,20,11 14,21,12,4', workbench: '0,0,4,26 6,0,9,26 !17,0,23,16 17,18,23,8',
};
