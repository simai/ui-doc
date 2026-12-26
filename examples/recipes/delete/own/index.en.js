// A personal filter is deleted at once: nobody else loses it and it can be
// brought back. The toast names what went and offers “Restore” for its life.
const views = [
  {id: 'v1', text: 'My orders this week', supporting: 'Status: new or paid', icon: 'filter_alt'},
  {id: 'v2', text: 'No reply for over a day', supporting: 'No reply, created over a day ago', icon: 'filter_alt'},
  {id: 'v3', text: 'Large orders', supporting: 'Amount: at least 50,000 RUB', icon: 'filter_alt'},
];

const initialize = async () => {
  await Promise.all(['sf-list'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#own-views');
  const toasts = document.querySelector('#own-toasts');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  const render = () => list.setItems({items: views, options: {hasMore: false}});
  list.actions = [{id: 'delete', text: 'Delete', icon: 'delete', destructive: true}];

  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'delete') return;
    const at = views.findIndex((view) => view.id === event.detail.ids[0]);
    if (at < 0) return;
    const [removed] = views.splice(at, 1);
    render();
    const toast = document.createElement('sf-toast');
    toast.setAttribute('icon', 'delete');
    toast.setAttribute('title', `Filter “${removed.text}” deleted`);
    toast.setAttribute('action-text', 'Restore');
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
