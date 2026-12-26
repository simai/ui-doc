// La pagina memorizza l’identificatore della riga aperta e lo riassegna al componente.
const initializeOpenExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-open');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'm1', text: 'Ordine № 1042 Pagato', supporting: 'Oggi, 9:40', icon: 'mail'},
    {id: 'm2', text: 'Recensione sulla consegna', supporting: 'Ieri', icon: 'mail'},
    {id: 'm3', text: 'Reso dell’ordine № 1017', supporting: '12 novembre', icon: 'mail'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
};

initializeOpenExample();
