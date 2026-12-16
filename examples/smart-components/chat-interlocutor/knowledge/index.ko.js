// 개인 도우미를 먼저 표시하고 지식 베이스 도우미는 별도 제목 아래에 표시합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-knowledge');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: '나의 도우미'},
    {id: 'sales', title: '판매 부서의 보조원'},
    {id: 'shop', title: '상점 지원', kind: 'knowledge'},
    {id: 'hr', title: '직원 규정', kind: 'knowledge'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
