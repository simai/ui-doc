// Les lignes partagent un menu d’actions. La page retire la ligne après suppression.
const initializeActionsExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-actions');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'download', text: 'Télécharger', icon: 'download'},
    {id: 'share', text: 'Partager', icon: 'share'},
    {id: 'delete', text: 'Supprimer', icon: 'delete', destructive: true},
  ];
  list.setItems({items: [
    {id: 'f1', text: 'Grille tarifaire.xlsx', supporting: '48 Ko', icon: 'description'},
    {id: 'f2', text: 'Contrat de fourniture.pdf', supporting: '1,2 Mo', icon: 'description'},
    {id: 'f3', text: 'Photo de l’entrepôt.jpg', supporting: '3,4 Mo', icon: 'image'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action === 'delete') event.detail.ids.forEach((id) => list.detach(id));
  });
};

initializeActionsExample();
