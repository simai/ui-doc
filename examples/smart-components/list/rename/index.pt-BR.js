// Renomeie no lugar; a página recusa um nome vazio e coloca de volta o antigo.
const initializeRenameExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-rename');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  const folders = [
    {id: 'd1', text: 'Contratos', icon: 'folder'},
    {id: 'd2', text: 'Faturas', icon: 'folder'},
    {id: 'd3', text: 'Fotos dos produtos', icon: 'folder'},
  ];
  list.setItems({items: folders, options: {hasMore: false}});
  list.addEventListener('sf-list-rename', (event) => {
    const folder = folders.find((item) => item.id === event.detail.id);
    if (!event.detail.text.trim()) {
      event.preventDefault();
      return;
    }
    if (folder) folder.text = event.detail.text;
  });
};

initializeRenameExample();
