// A notification row: what happened as the title, what it is about as the
// second line, “New” on the unread one.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#notes-do');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'a', text: 'New order 1042', supporting: 'Anna Belova · 3,490 RUB', icon: 'shopping_bag', badge: {text: 'New', tone: 'info'}},
    {id: 'b', text: 'Payment received for order 1039', supporting: 'Oleg Safin · 6,750 RUB', icon: 'payments'},
  ], options: {hasMore: false}});
};

initialize();
