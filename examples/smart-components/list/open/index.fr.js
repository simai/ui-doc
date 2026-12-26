// La page choisit la ligne ouverte et enregistre son identifiant.
const initializeOpenExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-open');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'm1', text: 'Commande № 1042 payée', supporting: 'Aujourd’hui, 9:40', icon: 'mail'},
    {id: 'm2', text: 'Avis sur la livraison', supporting: 'Hier', icon: 'mail'},
    {id: 'm3', text: 'Retour de la commande № 1017', supporting: '12 novembre', icon: 'mail'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
};

initializeOpenExample();
