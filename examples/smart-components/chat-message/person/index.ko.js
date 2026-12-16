// 사용자 간 대화입니다. 상대의 메시지는 시작
// 쪽, 내 메시지는 끝 쪽에 표시됩니다.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const theirs = document.querySelector('#chat-message-person');
  const own = document.querySelector('#chat-message-person-own');
  if (!theirs || !own || theirs.dataset.exampleReady === 'true') return;
  theirs.dataset.exampleReady = 'true';
  theirs.message = {
    id: 41,
    body: '일정 확인하시기 바랍니다.',
    authorName: '안나 스미르노바',
    files: [{id: 7, name: '그래프.xlsx', size: 20480, state: 'ready', downloadUrl: '/files/7'}],
  };
  theirs.display = {own: false, first: true, last: true, showName: true};
  own.message = {id: 42, body: '잘 보겠습니다 봐요', authorName: '당신은', isEdited: true};
  own.display = {own: true, first: true, last: true};
};

initialize();
