// 호스트가 다시 시도할 수 있는 오류와 한도를 다 써서 생기는 오류에 자체 문구를 제공합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const failed = document.querySelector('#chat-message-failed');
  const limit = document.querySelector('#chat-message-limit');
  if (!failed || !limit || failed.dataset.exampleReady === 'true') return;
  failed.dataset.exampleReady = 'true';
  // 채팅 창은 마지막 답변을 표시합니다. 메시지 컴포넌트를 단독으로 사용하면 페이지에서 그 표시를 설정합니다.
  failed.classList.add('sf-chat-message--last');
  failed.message = {id: 'msg_07', role: 'assistant', status: 'failed', text: '답을 얻지 못했습니다..'};
  limit.message = {id: 'msg_06', role: 'assistant', status: 'limit', text: '한 달간의 질문이 끝났다..', limit_resets_at: '2026-12-01T00:00:00Z'};
};

initialize();
