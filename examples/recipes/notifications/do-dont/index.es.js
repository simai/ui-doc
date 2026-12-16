// La fila de notificación tiene el evento como título y el contexto
// en la segunda línea. «Nuevo» identifica las notificaciones sin leer.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#notes-do');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'a', text: 'Nuevo pedido 1042', supporting: 'Ana Beltrán · 34,90 €', icon: 'shopping_bag', badge: {text: 'Nuevo', tone: 'info'}},
    {id: 'b', text: 'Pedido pagado 1039', supporting: 'Óscar Sáez · 67,50 €', icon: 'payments'},
  ], options: {hasMore: false}});
};

initialize();
