// 最初のページが表示されたとき、リストが表示され、その形を示し、「非常に忙しい」と表示されます。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-loading');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  await list.whenRendered();
  list.loading = true;
};

initialize();
