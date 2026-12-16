// 通知行标题说明发生了什么。
// 第二行显示补充信息，未读通知带“新”标记。
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#notes-do');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'a', text: '新订单 1042', supporting: '林安 · 3,490 元', icon: 'shopping_bag', badge: {text: '新', tone: 'info'}},
    {id: 'b', text: '订单 1039 已付款', supporting: '陈明 · 6,750 元', icon: 'payments'},
  ], options: {hasMore: false}});
};

initialize();
