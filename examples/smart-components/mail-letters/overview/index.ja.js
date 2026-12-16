// このページに存在するホストは、リストに文字を渡し、ユーザーが選択したことを実行します。この要素は何も保存せず、また、自律的に何も変更しません。
const minute = 60 * 1000;
const day = 24 * 60 * minute;
const ago = (span) => new Date(Date.now() - span).toISOString();
let letters = [
  {id: 'prj_1', title: '秋の送信', at: ago(5 * minute), blocks: 7},
  {id: 'prj_2', title: '招待状', at: ago(day), blocks: 4},
  {id: 'prj_3', title: 'ウェビナールの広告', at: ago(9 * day), blocks: 11},
  {id: 'prj_4', title: '夏の売り上げ', at: ago(40 * day), blocks: 1},
];
let next = 5;

const list = document.getElementById('mail-letters-overview');
const show = () => { list.letters = letters; };
list.addEventListener('sf-mail-letters-open', (event) => list.setAttribute('current', event.detail.id));
list.addEventListener('sf-mail-letters-copy', (event) => {
  const letter = letters.find((entry) => entry.id === event.detail.id);
  letters = [{...letter, id: `prj_${next++}`, title: `${letter.title} (コピー)`, at: ago(0)}, ...letters];
  show();
});
list.addEventListener('sf-mail-letters-rename', (event) => {
  letters = letters.map((entry) => (entry.id === event.detail.id ? {...entry, title: '新しい名称', at: ago(0)} : entry));
  show();
});
list.addEventListener('sf-mail-letters-delete', (event) => {
  letters = letters.filter((entry) => !event.detail.ids.includes(entry.id));
  show();
});
list.addEventListener('sf-mail-letters-create', () => {
  letters = [{id: `prj_${next++}`, title: '新しい手紙', at: ago(0), blocks: 0}, ...letters];
  show();
});
show();
