// 대화가 없으면 목록에 빈 상태와 새 대화 시작 버튼이 표시됩니다.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-empty');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setThreads([], {hasMore: false});
};

initialize();
