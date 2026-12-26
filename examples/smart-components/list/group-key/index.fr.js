// group-by="key" regroupe les lignes selon leur clé et l’ordre fourni par groups.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-key');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.groups = [{key: 'docs', text: 'Documents'}, {key: 'images', text: 'Images'}];
  list.setItems({items: [
    {id: 'f1', text: 'Rapport.pdf', supporting: '1,2 Mo', icon: 'description', group: 'docs'},
    {id: 'f2', text: 'Logo.svg', supporting: '14 Ko', icon: 'image', group: 'images'},
    {id: 'f3', text: 'Contrat.docx', supporting: '86 Ko', icon: 'description', group: 'docs'},
  ], options: {hasMore: false}});
};

initialize();
