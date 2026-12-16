// 直接删除可恢复的个人筛选条件。通知会说明删除了哪一项，并在显示期间提供恢复按钮。
const views = [
  {id: 'v1', text: '我本周的订单', supporting: '状态：新订单、已付款', icon: 'filter_alt'},
  {id: 'v2', text: '超过一天未回复', supporting: '回复：无；创建时间：超过一天', icon: 'filter_alt'},
  {id: 'v3', text: '大额订单', supporting: '金额：5 万元及以上', icon: 'filter_alt'},
];

const initialize = async () => {
  await Promise.all(['sf-list'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#own-views');
  const toasts = document.querySelector('#own-toasts');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  const render = () => list.setItems({items: views, options: {hasMore: false}});
  list.actions = [{id: 'delete', text: '删除', icon: 'delete', destructive: true}];

  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'delete') return;
    const at = views.findIndex((view) => view.id === event.detail.ids[0]);
    if (at < 0) return;
    const [removed] = views.splice(at, 1);
    render();
    const toast = document.createElement('sf-toast');
    toast.setAttribute('icon', 'delete');
    toast.setAttribute('title', `已删除“${removed.text}”筛选条件`);
    toast.setAttribute('action-text', '恢复');
    toast.setAttribute('action', 'undo');
    toast.setAttribute('duration', '8000');
    toast.addEventListener('sf-toast-action', () => {
      views.splice(Math.min(at, views.length), 0, removed);
      render();
      toast.remove();
    });
    toasts.append(toast);
  });

  render();
};

initialize();
