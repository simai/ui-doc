// Le délai de réponse est de dix secondes. À son expiration, la question passe à l’état expiré et émet une seule fois sf-confirm-expired. « Recommencer » ouvre un nouveau délai.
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
    docara.example.log('example', `Confirmation relancée pour ${SECONDS} s`);
  });
  ask();
};

initialize();
