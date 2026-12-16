// Mientras se carga la primera página, la lista muestra un indicador de carga y comunica que está ocupada.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-loading');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  await list.whenRendered();
  list.loading = true;
};

initialize();
