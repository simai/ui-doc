// Il componente dispone le righe. La pagina ne fornisce i dati, conserva la riga aperta e gestisce le azioni. Il registro mostra gli eventi.
const letters = [
  {id: 'l1', text: 'Invito al webinar', supporting: 'Modificato il 27 ottobre', icon: 'mail'},
  {id: 'l2', text: 'Novità di novembre', supporting: 'Bozza', icon: 'mail'},
  {id: 'l3', text: 'Fattura di ottobre', supporting: 'Inviato a 3.210 destinatari', icon: 'mail'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-overview');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'copy', text: 'Copia', icon: 'content_copy'},
    {id: 'delete', text: 'Elimina', icon: 'delete', destructive: true},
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
