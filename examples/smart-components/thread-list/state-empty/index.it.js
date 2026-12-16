// Quando l’elenco è vuoto, il componente lo segnala e offre la possibilità di iniziare una conversazione.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-empty');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setThreads([], {hasMore: false});
};

initialize();
