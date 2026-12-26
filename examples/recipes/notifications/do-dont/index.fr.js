// Chaque ligne de notification nomme l’événement dans le titre et l’élément concerné sur la seconde ligne. Marquez les entrées non lues d’une étiquette « Nouvelle ».
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#notes-do');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'a', text: 'Nouvelle commande 1042', supporting: 'Anna Belova · 3 490 €', icon: 'shopping_bag', badge: {text: 'Nouveau', tone: 'info'}},
    {id: 'b', text: 'Le commande a été réglée. 1039', supporting: 'Oleg Safin · 6 750 €', icon: 'payments'},
  ], options: {hasMore: false}});
};

initialize();
