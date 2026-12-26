// 성공하면 페이지가 state="accepted"를 지정합니다. 실패하면 state="open"으로 되돌리고 상태 줄에 이유를 표시하여 다시 시도할 수 있게 합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const questions = [...document.querySelectorAll('sf-confirm[data-server]')];
  const status = document.querySelector('#confirm-server-status');
  const reset = document.querySelector('#confirm-server-reset');
  if (!questions.length || questions[0].dataset.exampleReady === 'true') return;
  questions[0].dataset.exampleReady = 'true';

  for (const confirm of questions) {
    confirm.addEventListener('sf-confirm-answer', (event) => {
      docara.example.log('sf-confirm-answer', event.detail);
      if (!event.detail.accepted) {
        confirm.state = 'declined';
        return;
      }
      if (status && confirm.dataset.server === 'fail') status.textContent = '';
      setTimeout(() => {
        if (confirm.dataset.server === 'ok') {
          confirm.state = 'accepted';
          docara.example.log('state', 'accepted');
          return;
        }
        confirm.state = 'open';
        docara.example.log('state', 'open');
        if (status) status.textContent = '다른 참여자가 파일을 열고 있어 삭제할 수 없습니다. 다시 시도하세요.';
      }, 1200);
    });
  }
  reset?.addEventListener('click', () => {
    for (const confirm of questions) confirm.state = 'open';
    if (status) status.textContent = '';
    docara.example.log('example', 'restarted');
  });
};

initialize();
