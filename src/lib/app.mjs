// The exhibit: one inbox. The HTML below never changes; every era is a stylesheet (src/styles/eras.css).
const T = {
  en: {
    name: 'Postbox', search: 'Search mail', go: 'Search', user: 'mina', compose: 'Compose', inbox: 'Inbox',
    folders: [['Inbox', 3], ['Starred'], ['Sent'], ['Drafts', 1], ['Trash']], tools: ['Archive', 'Delete', 'Mark as read'],
    ask: 'Ask about this inbox', send: 'Ask',
    answer: ['Two people are waiting for you.', 'Ken needs the room booked by Friday. Aya wants a yes or no on the draft.'], draft: 'Draft both replies', skip: 'Not now',
    rows: [
      ['Ken Mori', 'Room for Friday', 'Can you book the big one? Twelve of us now.', '9:41', 1],
      ['Aya Sato', 'Draft of the poster', 'Second version attached. Yes or no is enough.', '9:12', 1],
      ['City Library', 'Your book is ready', 'Pick it up at the front desk by the 30th.', '8:30', 1],
      ['Tom Reed', 'Re: Lunch', 'The noodle place, then. Noon?', 'Mon', 0],
      ['Power company', 'Bill for November', 'The amount will be taken from your account.', 'Mon', 0],
      ['Yuki Hara', 'Photos from the lake', 'I kept the ones where nobody blinked.', 'Sun', 0],
      ['Bike shop', 'Repair finished', 'New chain, new brake pads. Open until seven.', 'Sat', 0],
      ['Ken Mori', 'Minutes', 'Short this time. Three decisions, one open.', 'Fri', 0],
    ],
  },
  ja: {
    name: 'Postbox', search: 'メールを検索', go: '検索', user: 'mina', compose: '新規作成', inbox: '受信箱',
    folders: [['受信箱', 3], ['スター付き'], ['送信済み'], ['下書き', 1], ['ゴミ箱']], tools: ['アーカイブ', '削除', '既読にする'],
    ask: 'この受信箱について聞く', send: '聞く',
    answer: ['返事を待っている人が2人います。', '森さんは金曜までに会議室の予約、佐藤さんはポスター案の可否を待っています。'], draft: '2通とも下書きする', skip: 'あとで',
    rows: [
      ['森 健', '金曜の会議室', '大きいほうを取れますか。12人になりました。', '9:41', 1],
      ['佐藤 彩', 'ポスターの下書き', '第2版を付けました。可否だけで大丈夫です。', '9:12', 1],
      ['市立図書館', '予約の本が届きました', '30日までに受付でお受け取りください。', '8:30', 1],
      ['Tom Reed', 'Re: 昼ごはん', 'じゃあ麺の店で。12時でいい?', '月', 0],
      ['電力会社', '11月分のご請求', '口座から引き落とします。', '月', 0],
      ['原 由紀', '湖の写真', '誰も目をつぶっていないものを残しました。', '日', 0],
      ['自転車店', '修理が終わりました', 'チェーンとブレーキを交換。7時まで開いています。', '土', 0],
      ['森 健', '議事録', '今回は短めです。決定3件、保留1件。', '金', 0],
    ],
  },
};
export function appHtml(lang = 'en') {
  const t = T[lang];
  return `<div class="top"><b class="logo">${t.name}</b><span class="search"><i class="field">${t.search}</i><i class="btn go">${t.go}</i></span><span class="user">${t.user}</span></div>` +
    `<div class="side"><span class="btn primary">${t.compose}</span><ul class="folders">${t.folders.map(([n, c], i) => `<li${i ? '' : ' class="on"'}><span>${n}</span>${c ? `<em>${c}</em>` : ''}</li>`).join('')}</ul></div>` +
    `<div class="main"><div class="bar"><b class="h">${t.inbox}</b><span class="tools">${t.tools.map((x) => `<span class="btn">${x}</span>`).join('')}</span></div>` +
    `<div class="answer"><b>${t.answer[0]}</b><span>${t.answer[1]}</span><span class="acts"><span class="btn primary">${t.draft}</span><span class="btn">${t.skip}</span></span></div>` +
    `<ul class="rows">${t.rows.map(([f, s, p, d, n], i) => `<li class="${n ? 'new' : ''}${i === 1 ? ' on' : ''}"><i class="av">${f[0]}</i><b class="from">${f}</b><strong>${s}</strong><span class="pv">${p}</span><time>${d}</time></li>`).join('')}</ul>` +
    `<div class="ask"><span>${t.ask}</span><span class="btn primary">${t.send}</span></div></div>`;
}
