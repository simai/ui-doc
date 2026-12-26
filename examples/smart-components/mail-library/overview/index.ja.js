// このページに存在するホスト：これは、その人の言葉に含まれるデータであり、要素はただその人が選んだことを示します。
const library = document.getElementById('mail-library-overview');
const status = document.getElementById('mail-library-overview-status');
const header = {family: 'header', title: 'ヘッダー', current: 'header-logo', items: [
  {type: 'header-logo', title: 'ロゴ', purpose: '中心のロゴ', icon: 'image'},
  {type: 'header-band', title: 'ポルシェ', purpose: '色のラベル ロゴ', icon: 'view_carousel'},
]};
library.groups = [{id: 'basics', title: '基礎'}, {id: 'commerce', title: '商品'}];
library.items = [
  {type: 'heading', title: '見出し', purpose: '手紙の主な考え方', icon: 'title', group: 'basics'},
  {type: 'text', title: 'テキスト', purpose: '段落または2', icon: 'notes', group: 'basics'},
  {type: 'price', title: '価格', purpose: '価格と古い価格', icon: 'sell', group: 'commerce'},
];
library.places = [header];
library.addEventListener('sf-mail-library-add', (event) => {
  status.textContent = `追加ブロック: ${event.detail.type}`;
});
library.addEventListener('sf-mail-library-replace', (event) => {
  library.places = [{...header, current: event.detail.type}];
  status.textContent = `ヘッダー: ${event.detail.type}`;
});
