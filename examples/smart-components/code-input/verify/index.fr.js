// Le champ signale que le code est complet. La page le vérifie, signale une erreur si elle le refuse et lève l’erreur à la prochaine saisie.
const initializeVerifyExample = async () => {
  await customElements.whenDefined('sf-input-code');
  const code = document.getElementById('verify-code');
  const status = document.getElementById('verify-status');
  if (!code || code.dataset.exampleReady === 'true') return;
  code.dataset.exampleReady = 'true';
  code.addEventListener('input', () => {
    if (code.hasAttribute('invalid')) {
      code.removeAttribute('invalid');
      code.removeAttribute('error-message');
    }
  });
  code.addEventListener('sf-input-code-completed', (event) => {
    status.textContent = 'Vérification du code…';
    setTimeout(() => {
      const ok = event.detail.value === '246810';
      code.toggleAttribute('invalid', !ok);
      if (ok) {
        code.removeAttribute('error-message');
        status.textContent = 'Code accepté. Vous êtes connecté.';
      } else {
        code.setAttribute('error-message', 'Code incorrect. Vérifiez le message et réessayez.');
        status.textContent = 'Code incorrect.';
      }
    }, 600);
  });
};

initializeVerifyExample();
