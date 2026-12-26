// L’elenco ha un solo menu delle azioni di riga. La pagina si occupa di rimuovere le righe eliminate.
const initializeActionsExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-actions');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'download', text: 'Scarica', icon: 'download'},
    {id: 'share', text: 'Condividi', icon: 'share'},
    {id: 'delete', text: 'Elimina', icon: 'delete', destructive: true},
  ];
  list.setItems({items: [
    {id: 'f1', text: 'Listino prezzi.xlsx', supporting: '48 kB', icon: 'description'},
    {id: 'f2', text: 'Contratto di fornitura.pdf', supporting: '1,2 MB', icon: 'description'},
    {id: 'f3', text: 'Foto del magazzino.jpg', supporting: '3,4 MB', icon: 'image'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action === 'delete') event.detail.ids.forEach((id) => list.detach(id));
  });
};

initializeActionsExample();
