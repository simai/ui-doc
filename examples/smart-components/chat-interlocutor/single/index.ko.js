// 대화 상대가 한 명이면 이름만 표시하며 선택 버튼은 동작하지 않습니다.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-single');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [{id: 'personal', title: '나의 도우미'}];
};

initialize();
