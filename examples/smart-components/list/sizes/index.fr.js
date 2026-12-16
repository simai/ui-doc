// Les mêmes lignes sont présentées aux trois paliers de taille.
const rows = [
  {id: 's1', text: 'E-mail d’invitation', supporting: 'Modèle', icon: 'mail'},
  {id: 's2', text: 'Facture', supporting: 'Modèle', icon: 'receipt'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  for (const list of document.querySelectorAll('[data-list-sizes-example]')) {
    if (list.dataset.exampleReady === 'true') continue;
    list.dataset.exampleReady = 'true';
    list.setItems({items: rows, options: {hasMore: false}});
  }
};

initialize();
