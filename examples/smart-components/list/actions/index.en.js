// One menu of row actions for the whole list; the page removes a deleted row.
const initializeActionsExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-actions');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'download', text: 'Download', icon: 'download'},
    {id: 'share', text: 'Share', icon: 'share'},
    {id: 'delete', text: 'Delete', icon: 'delete', destructive: true},
  ];
  list.setItems({items: [
    {id: 'f1', text: 'Price list.xlsx', supporting: '48 KB', icon: 'description'},
    {id: 'f2', text: 'Supply agreement.pdf', supporting: '1.2 MB', icon: 'description'},
    {id: 'f3', text: 'Warehouse photo.jpg', supporting: '3.4 MB', icon: 'image'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action === 'delete') event.detail.ids.forEach((id) => list.detach(id));
  });
};

initializeActionsExample();
