// El host local proporciona las conversaciones y responde a las acciones. La lista no carga datos por su cuenta.
const day = 24 * 60 * 60 * 1000;
const now = Date.now();
const threads = [
  {id: 't1', title: 'Plan de lanzamiento del catálogo', updated_at: new Date(now - 20 * 60 * 1000).toISOString(), caption: 'Ana: aprobó el diseño', unread: 2},
  {id: 't2', title: 'Consultas sobre el pago', updated_at: new Date(now - 3 * 60 * 60 * 1000).toISOString(), caption: 'Asistente: factura enviada'},
  {id: 't3', title: 'Informe de septiembre', updated_at: new Date(now - day - 60 * 60 * 1000).toISOString()},
  {id: 't4', title: 'Migración del sitio', updated_at: new Date(now - 5 * day).toISOString(), caption: 'Oleg: DNS actualizados'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-ungrouped');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setThreads(threads, {hasMore: false});
  list.addEventListener('sf-chat-threads-open', (event) => { list.selected = event.detail.id; });
  list.addEventListener('sf-chat-threads-archive', (event) => { list.removeThread(event.detail.id); });
};

initialize();
