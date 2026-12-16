// 全リスト用の行操作メニュー1つ；ページは削除された行を削除します。
const initializeActionsExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-actions');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'download', text: 'ダウンロード', icon: 'download'},
    {id: 'share', text: '共有する', icon: 'share'},
    {id: 'delete', text: '削除', icon: 'delete', destructive: true},
  ];
  list.setItems({items: [
    {id: 'f1', text: '価格リスト.xlsx', supporting: '48 KB', icon: 'description'},
    {id: 'f2', text: '仕入れ契約.pdf', supporting: '1.2 MB', icon: 'description'},
    {id: 'f3', text: '倉庫の写真.jpg', supporting: '3.4 MB', icon: 'image'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action === 'delete') event.detail.ids.forEach((id) => list.detach(id));
  });
};

initializeActionsExample();
