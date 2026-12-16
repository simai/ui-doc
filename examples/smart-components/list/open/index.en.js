// The page decides which row is open: it writes the opened id back.
const initializeOpenExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-open');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'm1', text: 'Order #1042 paid', supporting: 'Today, 9:40', icon: 'mail'},
    {id: 'm2', text: 'Delivery review', supporting: 'Yesterday', icon: 'mail'},
    {id: 'm3', text: 'Return for order #1017', supporting: 'November 12', icon: 'mail'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
};

initializeOpenExample();
