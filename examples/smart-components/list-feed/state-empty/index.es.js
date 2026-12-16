// No hay entradas: el espacio vacío se muestra en lugar de la columna.
const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-empty');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.setItems({items: [], options: {hasMore: false}});
};

initialize();
