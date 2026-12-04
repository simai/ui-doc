// group-by="key" agrupa por cada grupo da linha, na ordem dos grupos.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-key');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.groups = [{key: 'docs', text: 'Documentos'}, {key: 'images', text: 'Imagens'}];
  list.setItems({items: [
    {id: 'f1', text: 'Relatório.pdf', supporting: '1,2 MB', icon: 'description', group: 'docs'},
    {id: 'f2', text: 'Logotipo.svg', supporting: '14 KB', icon: 'image', group: 'images'},
    {id: 'f3', text: 'Contrato.docx', supporting: '86 KB', icon: 'description', group: 'docs'},
  ], options: {hasMore: false}});
};

initialize();
