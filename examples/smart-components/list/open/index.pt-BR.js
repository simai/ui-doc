// A página decide qual linha está aberta: ela grava o id da linha aberta de volta.
const initializeOpenExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-open');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'm1', text: 'Pedido nº 1042 Pago', supporting: 'Hoje, 9:40', icon: 'mail'},
    {id: 'm2', text: 'Avaliação de entrega', supporting: 'Ontem', icon: 'mail'},
    {id: 'm3', text: 'Retorno por pedido nº 1017', supporting: '12 de novembro', icon: 'mail'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
};

initializeOpenExample();
