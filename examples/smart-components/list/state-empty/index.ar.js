// بدون صفوف: تعرض القائمة sf-empty-state مع empty-text كعنوان لها.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-empty');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [], options: {hasMore: false}});
};

initialize();
