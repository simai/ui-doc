// 问题在 10 秒内有效；过期时通过 sf-confirm-expired 通知一次。点击“重新开始”会再次提问。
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
    docara.example.log('example', `已重新提问，有效期为 ${SECONDS} 秒`);
  });
  ask();
};

initialize();
