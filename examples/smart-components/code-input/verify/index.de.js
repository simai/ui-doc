// Die Seite prüft den Code, wie es eine Anwendung tun würde. Das Feld meldet nur, ob
// der Code vollständig ist. Ein falscher Code markiert es als ungültig. Weitere Eingabe entfernt den Fehler.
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
    status.textContent = 'Code wird geprüft…';
    setTimeout(() => {
      const ok = event.detail.value === '246810';
      code.toggleAttribute('invalid', !ok);
      if (ok) {
        code.removeAttribute('error-message');
        status.textContent = 'Code gültig. Sie sind angemeldet.';
      } else {
        code.setAttribute('error-message', 'Der Code ist ungültig. Prüfen Sie die Nachricht und geben Sie den Code erneut ein.');
        status.textContent = 'Der Code ist ungültig.';
      }
    }, 600);
  });
};

initializeVerifyExample();
