// 会話はまだありません。リストには表示されており、新しい会話の提案もされています。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-empty');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setThreads([], {hasMore: false});
};

initialize();
