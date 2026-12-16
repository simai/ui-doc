// 两个列表包含相同的三个站点。第一个只标记异常项，第二个给每行都加上状态徽标。
const rows = [
  {id: 'a', text: '商城', supporting: 'nord-wind.example', icon: 'storefront'},
  {id: 'b', text: '博客', supporting: 'travel-notes.example', icon: 'article', badge: {text: '证书', tone: 'warning'}},
  {id: 'c', text: '企业展示站', supporting: 'simai.example', icon: 'language'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const good = document.querySelector('#rows-do');
  const bad = document.querySelector('#rows-dont');
  if (!good || good.dataset.exampleReady === 'true') return;
  good.dataset.exampleReady = 'true';
  good.setItems({items: rows, options: {hasMore: false}});
  bad.setItems({items: rows.map((row) => ({...row, badge: row.badge ?? {text: '正常', tone: 'success'}})), options: {hasMore: false}});
};

initialize();
