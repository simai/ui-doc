// 同じ3つのサイトを含む2つのリストがあります。1つ目のリストは、問題のあるサイトのみをマークし、2つ目のリストは、すべての行にステータスバッジを付与します。
const rows = [
  {id: 'a', text: 'ショップ', supporting: 'nord-wind.ru', icon: 'storefront'},
  {id: 'b', text: 'ブログ', supporting: 'travel-notes.ru', icon: 'article', badge: {text: '証明書', tone: 'warning'}},
  {id: 'c', text: '会社案内', supporting: 'simai.example', icon: 'language'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const good = document.querySelector('#rows-do');
  const bad = document.querySelector('#rows-dont');
  if (!good || good.dataset.exampleReady === 'true') return;
  good.dataset.exampleReady = 'true';
  good.setItems({items: rows, options: {hasMore: false}});
  bad.setItems({items: rows.map((row) => ({...row, badge: row.badge ?? {text: '稼働中', tone: 'success'}})), options: {hasMore: false}});
};

initialize();
