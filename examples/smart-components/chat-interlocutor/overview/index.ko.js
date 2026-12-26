// 서버는 대화 상대를 나열하고 요소는 이를 표시하며
// 선택을 알립니다. 호스트가 대화를 시작한 뒤 `value`를 씁니다.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-overview');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: '나의 도우미'},
    {id: 'sales', title: '판매 부서의 보조원'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
