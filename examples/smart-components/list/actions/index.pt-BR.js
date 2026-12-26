// Um menu de ações por linha para a lista inteira; a página remove uma linha excluída.
const initializeActionsExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-actions');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'download', text: 'Baixar', icon: 'download'},
    {id: 'share', text: 'Compartilhar', icon: 'share'},
    {id: 'delete', text: 'Excluir', icon: 'delete', destructive: true},
  ];
  list.setItems({items: [
    {id: 'f1', text: 'Lista de preços.xlsx', supporting: '48 KB', icon: 'description'},
    {id: 'f2', text: 'Contrato de fornecimento.pdf', supporting: '1,2 MB', icon: 'description'},
    {id: 'f3', text: 'Fotos do depósito.jpg', supporting: '3,4 MB', icon: 'image'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action === 'delete') event.detail.ids.forEach((id) => list.detach(id));
  });
};

initializeActionsExample();
