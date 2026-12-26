// La lista solo posee el diseño: la página da las filas, escribe de nuevo la fila abierta y hace lo que pide una acción. El registro de ejemplo muestra los eventos.
const letters = [
  {id: 'l1', text: 'Invitación a webinar', supporting: 'Modificado 27 octubre', icon: 'mail'},
  {id: 'l2', text: 'Noticias de noviembre', supporting: 'Borrador', icon: 'mail'},
  {id: 'l3', text: 'Factura de octubre', supporting: 'Enviado 3 210 a los destinatarios', icon: 'mail'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-overview');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'copy', text: 'Copiar', icon: 'content_copy'},
    {id: 'delete', text: 'Eliminar', icon: 'delete', destructive: true},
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
