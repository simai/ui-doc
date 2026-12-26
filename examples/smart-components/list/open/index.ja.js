// ページは開いている行を決定する：開いているIDを再設定する。
const initializeOpenExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-open');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'm1', text: '注文 № 1042 支払済みです', supporting: '今日です, 9:40', icon: 'mail'},
    {id: 'm2', text: '配送のフィードバック', supporting: '昨日', icon: 'mail'},
    {id: 'm3', text: '注文 #1017 の返品', supporting: '11月12日', icon: 'mail'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
};

initializeOpenExample();
