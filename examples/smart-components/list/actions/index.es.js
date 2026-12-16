// Un menú de acciones de fila para toda la lista; la página elimina una fila eliminada.
const initializeActionsExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-actions');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'download', text: 'Descargar', icon: 'download'},
    {id: 'share', text: 'Compartir', icon: 'share'},
    {id: 'delete', text: 'Eliminar', icon: 'delete', destructive: true},
  ];
  list.setItems({items: [
    {id: 'f1', text: 'Lista de precios.xlsx', supporting: '48 KB', icon: 'description'},
    {id: 'f2', text: 'Contrato de suministro.pdf', supporting: '1,2 MB', icon: 'description'},
    {id: 'f3', text: 'Fotos del almacén.jpg', supporting: '3,4 MB', icon: 'image'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action === 'delete') event.detail.ids.forEach((id) => list.detach(id));
  });
};

initializeActionsExample();
