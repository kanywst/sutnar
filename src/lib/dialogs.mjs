// "Delete report.pdf?" by the house rules in research/companies.json. Order and wording come from the notes; styles are in companies.css.
const f = 'report.pdf';
const D = {
  'co-xerox-star': { name: 'Xerox Star', html: (t) => `<div class="strip">${t(`Delete ${f}?`, `${f} を削除しますか`)} <u>${t('Yes', 'はい')}</u> <u>${t('No', 'いいえ')}</u></div><div class="ico"><i></i>${f}</div>` },
  'co-apple-macintosh': { name: 'Apple Macintosh', html: (t) => box(tri(), `<p>${t(`Are you sure you want to delete “${f}”?`, `「${f}」を削除してもよろしいですか`)}</p>`, [['d', t('Delete', '削除')], ['c def', t('Don’t Delete', '削除しない')]]) },
  'co-open-look': { name: 'Sun OPEN LOOK', html: (t) => box('', `<p>${t(`You are about to delete ${f}. You can:`, `${f} を削除しようとしています。選べる操作:`)}</p>`, [['d def', t('Delete', '削除')], ['c', t('Cancel', 'キャンセル')]], '', '<i class="wedge"></i><i class="ptr"></i>') },
  'co-ibm-cua': { name: 'IBM CUA', html: (t) => box('<i class="ex">!</i>', `<p>${t(`${f} will be deleted. Select Delete to remove it or Cancel to keep it.`, `${f} は削除されます。消す場合は「削除」、残す場合は「キャンセル」を選んでください。`)}</p>`, [['d', t('<u>D</u>elete', '削除')], ['c def', t('Cancel', 'キャンセル')], ['', t('Help', 'ヘルプ')]], t(`${f} - Delete`, `${f} - 削除`)) },
  'co-nextstep': { name: 'NeXTSTEP', html: (t) => box('<i class="app"></i>', `<b>${t('Delete', '削除')}</b><p>${t(`Do you really want to delete ${f}?`, `${f} を本当に削除しますか`)}</p>`, [['c', t('Cancel', 'キャンセル')], ['d', t('Delete', '削除')]], ' ') },
  'co-windows-95': { name: 'Windows 95', html: (t) => box(tri(), `<p>${t(`Delete ${f}?`, `${f} を削除しますか`)}</p>`, [['d', t('<u>Y</u>es', 'はい(<u>Y</u>)')], ['c def', t('<u>N</u>o', 'いいえ(<u>N</u>)')]], `${f}<i class="x">×</i>`) },
  'co-material-2014': { name: 'Material Design', html: (t) => box('', `<p>${t(`Delete ${f}?`, `${f} を削除しますか`)}</p>`, [['c', t('Cancel', 'キャンセル')], ['d', t('Delete', '削除')]]) },
  'co-apple-hig-now': { name: 'Apple', html: (t) => box('<i class="app"></i>', `<b>${t(`Delete “${f}”?`, `「${f}」を削除しますか`)}</b><p>${t('You can’t undo this action.', 'この操作は取り消せません。')}</p>`, [['c', t('Cancel', 'キャンセル')], ['d', t('Delete', '削除')]]) },
  'co-microsoft-fluent': { name: 'Microsoft Fluent', html: (t) => box('', `<b>${t(`Delete ${f} permanently?`, `${f} を完全に削除しますか`)}</b><p>${t('If you delete this file, you won’t be able to recover it. Do you want to delete it?', 'このファイルは削除すると元に戻せません。削除しますか')}</p>`, [['d', t('Delete', '削除')], ['c', t('Cancel', 'キャンセル')]]) },
  'co-ibm-carbon': { name: 'IBM Carbon', html: (t) => box('', `<b>${t(`Delete ${f}`, `${f} を削除`)}</b><i class="x">×</i><p>${t('This cannot be undone.', 'この操作は取り消せません。')}</p>`, [['c', t('Cancel', 'キャンセル')], ['d', t('Delete', '削除')]]) },
};
const tri = () => '<svg class="tri" viewBox="0 0 40 36"><path d="M20 2 38 34H2Z"/><path class="m" d="M20 13v11M20 28v3"/></svg>';
const box = (icon, text, buttons, bar = '', extra = '') => `${extra}<div class="dlg">${bar ? `<div class="bar">${bar}</div>` : ''}<div class="in">${icon}<div class="tx">${text}</div></div><div class="bt">${buttons.map(([c, l]) => `<span class="${c}">${l}</span>`).join('')}</div></div>`;
export default D;
