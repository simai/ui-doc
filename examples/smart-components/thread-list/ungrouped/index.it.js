// La pagina fornisce le conversazioni e risponde alle azioni dell’utente. L’elenco non carica dati in autonomia.
const day = 24 * 60 * 60 * 1000;
const now = Date.now();
const threads = [
  {id: 't1', title: 'Piano di lancio del catalogo', updated_at: new Date(now - 20 * 60 * 1000).toISOString(), caption: 'Anna: bozza approvata', unread: 2},
  {id: 't2', title: 'Domande sui pagamenti', updated_at: new Date(now - 3 * 60 * 60 * 1000).toISOString(), caption: 'Assistente: fattura inviata'},
  {id: 't3', title: 'Rapporto di settembre', updated_at: new Date(now - day - 60 * 60 * 1000).toISOString()},
  {id: 't4', title: 'Migrazione del sito', updated_at: new Date(now - 5 * day).toISOString(), caption: 'Oliviero: DNS aggiornato'},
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
