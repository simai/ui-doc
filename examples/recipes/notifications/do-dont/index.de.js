// Die Glocke öffnet die Benachrichtigungen und zählt ungelesene Einträge.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#notes-do');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'a', text: 'Neue Bestellung 1042', supporting: 'Anna Belowa · 34,90 €', icon: 'shopping_bag', badge: {text: 'Neu', tone: 'info'}},
    {id: 'b', text: 'Bestellung 1039 bezahlt', supporting: 'Oleg Safin · 67,50 €', icon: 'payments'},
  ], options: {hasMore: false}});
};

initialize();
