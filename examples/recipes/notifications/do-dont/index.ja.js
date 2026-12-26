// 通知の行：タイトルは「何があったか」、2行目は「概要」、未読のものは「新規」と表示されます。
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#notes-do');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'a', text: '新しい注文 1042', supporting: '青木 花 · 3 490 円', icon: 'shopping_bag', badge: {text: '新規', tone: 'info'}},
    {id: 'b', text: '注文支払い 1039', supporting: 'オレッグ・サフィン · 6 750 円', icon: 'payments'},
  ], options: {hasMore: false}});
};

initialize();
