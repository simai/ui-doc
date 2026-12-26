// リストが担当するのはレイアウトです。行データの提供、開いた行の記録、要求された操作の実行はページ側が行います。イベントは例のログに表示します。
const letters = [
  {id: 'l1', text: 'ウェビナーへの招待', supporting: '10月27日更新', icon: 'mail'},
  {id: 'l2', text: '11月のニュース', supporting: 'ドラフト', icon: 'mail'},
  {id: 'l3', text: '10月の請求額', supporting: '送信されました 3 210 受取人へ', icon: 'mail'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-overview');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'copy', text: 'コピー', icon: 'content_copy'},
    {id: 'delete', text: '削除', icon: 'delete', destructive: true},
  ];
  list.setItems({items: letters, options: {hasMore: false}});
  list.selected = 'l2';
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
  list.addEventListener('sf-list-apply', (event) => {
    const [id] = event.detail.ids;
    if (event.detail.action === 'delete') list.detach(id);
  });
};

initialize();
