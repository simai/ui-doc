// 첫 페이지를 불러오는 동안 목록은 스켈레톤과 로딩 상태를 표시합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-loading');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  await list.whenRendered();
  list.loading = true;
};

initialize();
