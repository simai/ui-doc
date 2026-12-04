// La página decide qué fila está abierta: escribe el identificador abierto de nuevo.
const initializeOpenExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-open');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'm1', text: 'Pedido n.º 1042 Pagado', supporting: 'Hoy, 9:40', icon: 'mail'},
    {id: 'm2', text: 'Revisión de entrega', supporting: 'Ayer', icon: 'mail'},
    {id: 'm3', text: 'Devolución por pedido n.º 1017', supporting: '12 noviembre', icon: 'mail'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
};

initializeOpenExample();
