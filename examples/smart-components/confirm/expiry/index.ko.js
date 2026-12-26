// 10초 동안 답할 수 있습니다. 시간이 지나면 만료 상태가 되고 sf-confirm-expired를 한 번 보냅니다. 다시 시작하면 새 제한 시간으로 확인을 요청합니다.
const SECONDS = 10;
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const confirm = document.querySelector('sf-confirm');
  const restart = document.querySelector('#confirm-expiry-restart');
  if (!confirm || confirm.dataset.exampleReady === 'true') return;
  confirm.dataset.exampleReady = 'true';
  const ask = () => {
    confirm.setAttribute('expires-at', new Date(Date.now() + SECONDS * 1000).toISOString());
    confirm.state = 'open';
  };
  confirm.addEventListener('sf-confirm-expired', (event) => docara.example.log('sf-confirm-expired', event.detail));
  confirm.addEventListener('sf-confirm-answer', (event) => {
    docara.example.log('sf-confirm-answer', event.detail);
    confirm.state = event.detail.accepted ? 'accepted' : 'declined';
  });
  restart?.addEventListener('click', () => {
    ask();
    docara.example.log('example', `asked again for ${SECONDS} s`);
  });
  ask();
};

initialize();
