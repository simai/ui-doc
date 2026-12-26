// 個人のフィルターが完全に削除されます。他の人は削除されず、復元可能です。この機能は、何が起こったかを説明し、「元に戻す」という提案をしています。
const views = [
  {id: 'v1', text: '1週間の注文', supporting: '状態:新しく、有料', icon: 'filter_alt'},
  {id: 'v2', text: '答えが無い日', supporting: '答え: いや、作成: 1日以上', icon: 'filter_alt'},
  {id: 'v3', text: '大きな注文', supporting: '金額: から 50 000 円', icon: 'filter_alt'},
];

const initialize = async () => {
  await Promise.all(['sf-list'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#own-views');
  const toasts = document.querySelector('#own-toasts');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  const render = () => list.setItems({items: views, options: {hasMore: false}});
  list.actions = [{id: 'delete', text: '削除', icon: 'delete', destructive: true}];

  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'delete') return;
    const at = views.findIndex((view) => view.id === event.detail.ids[0]);
    if (at < 0) return;
    const [removed] = views.splice(at, 1);
    render();
    const toast = document.createElement('sf-toast');
    toast.setAttribute('icon', 'delete');
    toast.setAttribute('title', `フィルター 「${removed.text}」 遠く`);
    toast.setAttribute('action-text', '返す');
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
