// 행이 없으면 empty-text를 제목으로 사용하여 sf-empty-state를 표시합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-empty');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [], options: {hasMore: false}});
};

initialize();
