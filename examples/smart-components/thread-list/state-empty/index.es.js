// Sin conversaciones, la lista informa de ello y ofrece iniciar una.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-empty');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setThreads([], {hasMore: false});
};

initialize();
