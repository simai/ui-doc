// 호스트가 메시지를 전달하면 요소는 이를 렌더링하고
// 사용자 동작을 알립니다. 자체적으로 데이터를 불러오지는 않습니다.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-overview');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.message = {
    id: 'msg_03',
    role: 'assistant',
    status: 'completed',
    verification: 'verified',
    html: '<h2>휴가</h2><p>연간 휴가 — <strong>28 일정일</strong>[1]. 전송 - 신청서[2].</p><ul><li>글 <code>러시아의 TK 115</code></li></ul>',
    text: '연간 휴가 — 28 일정일[1]. 전송 - 신청서[2].',
    sources: [
      {n: 1, kind: 'base', title: '휴가에 관한 규정', excerpt: '일자리에서 일하는 사람은 연간 기본 임금 휴가를 받는다. 28 일정일.'},
      {n: 2, kind: 'web', title: '노동법, 기사 124'},
    ],
    summary: {text: '찾았습니다 2 답변 확인, 답변 확인'},
  };
};

initialize();
