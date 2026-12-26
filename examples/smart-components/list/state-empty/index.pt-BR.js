// Sem linhas: a lista exibe o estado vazio sf-empty-state com o texto vazio como seu cabeçalho.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-empty');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [], options: {hasMore: false}});
};

initialize();
