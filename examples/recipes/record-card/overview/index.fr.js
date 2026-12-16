// L’en-tête de la fiche contient le fil d’Ariane, un lien et le menu « ⋯ ». Les propriétés se modifient ensemble. Sur grand écran, l’historique se trouve à côté ; sur petit écran, il passe dessous.
const initialize = async () => {
  await Promise.all(['sf-menu-context', 'sf-button-icon'].map((tag) => customElements.whenDefined(tag)));
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  menu.entries = [
    {id: 'copy', text: 'Copier l’adresse', icon: 'content_copy'},
    {id: 'stop', text: 'Arrêtez.', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'Supprimer le site', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
};

initialize();
