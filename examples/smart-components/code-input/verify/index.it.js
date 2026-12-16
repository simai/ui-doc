// La pagina controlla il codice come in un’applicazione. Il campo indica soltanto
// se è completo. Un codice errato imposta invalid e una nuova modifica cancella l’errore.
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
    status.textContent = 'Controllo codice.…';
    setTimeout(() => {
      const ok = event.detail.value === '246810';
      code.toggleAttribute('invalid', !ok);
      if (ok) {
        code.removeAttribute('error-message');
        status.textContent = 'Codice corretto. Accesso effettuato.';
      } else {
        code.setAttribute('error-message', 'Codice non valido. Controlla il messaggio e riprova.');
        status.textContent = 'Il codice non va bene..';
      }
    }, 600);
  });
};

initializeVerifyExample();
