// Uma linha de notificação: o que aconteceu como título, o que é sobre como o
// segunda linha, “Novo” no não lido.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#notes-do');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'a', text: 'Novo pedido 1042', supporting: 'Ana Barros · R$ 3.490,00', icon: 'shopping_bag', badge: {text: 'Novo', tone: 'info'}},
    {id: 'b', text: 'Pagamento recebido por ordem 1039', supporting: 'Olavo Silva · R$ 6.750,00', icon: 'payments'},
  ], options: {hasMore: false}});
};

initialize();
