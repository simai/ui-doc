// La liste gère la présentation. La page fournit les lignes, désigne celle qui est ouverte et exécute les actions demandées. Le journal affiche les événements.
const letters = [
  {id: 'l1', text: 'Invitation au webinaire', supporting: 'Modifié 27 octobre', icon: 'mail'},
  {id: 'l2', text: 'Actualités de novembre', supporting: 'Brouillon', icon: 'mail'},
  {id: 'l3', text: 'Facture d’octobre', supporting: 'Envoyé à 3 210 destinataires', icon: 'mail'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-overview');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'copy', text: 'Copier', icon: 'content_copy'},
    {id: 'delete', text: 'Supprimer', icon: 'delete', destructive: true},
  ];
  list.setItems({items: letters, options: {hasMore: false}});
  list.selected = 'l2';
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
  list.addEventListener('sf-list-apply', (event) => {
    const [id] = event.detail.ids;
    if (event.detail.action === 'delete') list.detach(id);
  });
};

initialize();
