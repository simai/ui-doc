// Il titolo descrive l’evento, la seconda riga identifica l’elemento interessato e il badge «Nuova»
// segnala una notifica da leggere.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#notes-do');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'a', text: 'Nuovo ordine 1042', supporting: 'Anna Belli · 3.490,00 €', icon: 'shopping_bag', badge: {text: 'Nuovo', tone: 'info'}},
    {id: 'b', text: 'Pagamento ricevuto per ordine 1039', supporting: 'Luca Sarti · 6.750,00 €', icon: 'payments'},
  ], options: {hasMore: false}});
};

initialize();
