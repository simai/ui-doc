// Con group-by="key" le righe vengono raggruppate per chiave, nell’ordine definito dai gruppi.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-key');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.groups = [{key: 'docs', text: 'Documenti'}, {key: 'images', text: 'Immagini'}];
  list.setItems({items: [
    {id: 'f1', text: 'Report.pdf', supporting: '1,2 MB', icon: 'description', group: 'docs'},
    {id: 'f2', text: 'Logo.svg', supporting: '14 kB', icon: 'image', group: 'images'},
    {id: 'f3', text: 'Contratto.docx', supporting: '86 kB', icon: 'description', group: 'docs'},
  ], options: {hasMore: false}});
};

initialize();
