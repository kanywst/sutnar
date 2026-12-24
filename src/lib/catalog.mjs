// The sample app for the catalogue: one roastery's orders, drawn in every layout. Looks are only CSS (src/styles/catalog.css).
const S = { todo: ['To roast', '焙煎待ち'], doing: ['Roasting', '焙煎中'], done: ['Shipped', '発送済み'], late: ['Late', '遅れ'] };
const O = [
  ['1042', ['Mori Books', '森書店'], ['Ethiopia, 2 kg', 'エチオピア 2kg'], 'late', 84, 12, ['Asked for it before the reading on Friday. Grind for paper filter.', '金曜の朗読会までに必要とのこと。ペーパー用に挽く。']],
  ['1043', ['Lake Cabin', '湖の小屋'], ['House blend, 5 kg', 'ハウスブレンド 5kg'], 'todo', 160, 12, ['Whole beans, two bags.', '豆のまま、2袋に分ける。']],
  ['1044', ['Studio Nine', 'スタジオ9'], ['Decaf, 1 kg', 'デカフェ 1kg'], 'doing', 46, 13, ['Leave at the side door.', '横の入口に置く。']],
  ['1045', ['Harbour Kiosk', '港の売店'], ['Dark roast, 8 kg', '深煎り 8kg'], 'todo', 240, 14, ['Boat leaves at 7:40.', '船は7時40分発。']],
  ['1046', ['Aya Sato', '佐藤 彩'], ['Kenya, 500 g', 'ケニア 500g'], 'done', 28, 11, ['Gift wrap.', '贈り物用に包む。']],
  ['1047', ['Bike shop', '自転車店'], ['House blend, 2 kg', 'ハウスブレンド 2kg'], 'done', 64, 11, ['Pays monthly.', '月末にまとめて支払い。']],
  ['1048', ['City Library', '市立図書館'], ['Decaf, 3 kg', 'デカフェ 3kg'], 'todo', 132, 15, ['Invoice to the front desk.', '請求書は受付へ。']],
];
export function kit(t) {
  const yen = (n) => t('$' + n, '¥' + (n * 150).toLocaleString('en'));
  const st = (k) => `<em class="st ${k}">${t(...S[k])}</em>`;
  const btn = (en, ja, c = '') => `<span class="b ${c}">${t(en, ja)}</span>`;
  const nav = (on = 0) => [['Orders', '注文'], ['Beans', '豆'], ['Customers', '顧客'], ['Deliveries', '配達'], ['Reports', '集計']].map((x, i) => `<span class="${i === on ? 'on' : ''}">${t(...x)}</span>`).join('');
  const side = (on) => `<nav class="side"><b class="lg">Kettle</b>${nav(on)}<i class="sp"></i><span>${t('Settings', '設定')}</span></nav>`;
  const head = (en, ja, acts = btn('New order', '注文を追加', 'p')) => `<header class="hd"><b>${t(en, ja)}</b><i class="sp"></i>${acts}</header>`;
  const row = (o, i) => `<li class="${i === 0 ? 'on' : ''}"><b>${t(...o[1])}</b><span>${t(...o[2])}</span>${st(o[3])}<u>${yen(o[4])}</u></li>`;
  const list = (n = 7) => `<ul class="ls">${O.slice(0, n).map(row).join('')}</ul>`;
  const table = `<table class="tb"><thead><tr>${[['No.', '番号'], ['Customer', '顧客'], ['Beans', '豆'], ['State', '状態'], ['Total', '金額']].map((h) => `<th>${t(...h)}</th>`).join('')}</tr></thead><tbody>${O.map((o, i) => `<tr class="${i === 0 ? 'on' : ''}"><td>${o[0]}</td><td><b>${t(...o[1])}</b></td><td>${t(...o[2])}</td><td>${st(o[3])}</td><td>${yen(o[4])}</td></tr>`).join('')}</tbody></table>`;
  const detail = `<section class="dt"><b class="h">${t(...O[0][1])}</b>${st(O[0][3])}<p>${t(...O[0][2])}</p><p>${t(...O[0][6])}</p><p class="ac">${btn('Start roasting', '焙煎を始める', 'p')}${btn('Move the date', '日付を変える')}</p></section>`;
  return { t, yen, st, btn, nav, side, head, list, table, detail, O, S };
}
