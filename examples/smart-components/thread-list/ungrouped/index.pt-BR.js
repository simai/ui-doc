// Um aplicação que vive nesta página: ele entrega a lista suas conversas e
// A lista não carrega nada por si só.
const day = 24 * 60 * 60 * 1000;
const now = Date.now();
const threads = [
  {id: 't1', title: 'Plano de lançamento do catálogo', updated_at: new Date(now - 20 * 60 * 1000).toISOString(), caption: 'Ana: aprovei o layout', unread: 2},
  {id: 't2', title: 'Dúvidas sobre pagamento', updated_at: new Date(now - 3 * 60 * 60 * 1000).toISOString(), caption: 'Assistente: fatura enviada'},
  {id: 't3', title: 'Relatório de setembro', updated_at: new Date(now - day - 60 * 60 * 1000).toISOString()},
  {id: 't4', title: 'Migração do site', updated_at: new Date(now - 5 * day).toISOString(), caption: 'Olavo: DNS atualizados'},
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
