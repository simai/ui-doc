const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-survey');
  // Das Formular wartet. Der Host setzt das Ergebnis, sobald die Antwort zugestellt wurde.
  form.addEventListener('sf-form-answer', (event) => {
    setTimeout(() => {
      form.setAttribute('state', event.detail.accepted ? 'accepted' : 'declined');
    }, 800);
  });
};

start();

// Nur für das Beispiel: Der Dokumentations-Frame kann keine
// Formulare absenden und der Browser meldet kein submit.
// Der Klick auf die Schaltfläche übergibt submit an
// das Formular. Auf der Website übernimmt das der Browser.
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('sf-form [type="submit"]');
  if (!button) return;
  event.preventDefault();
  button.form?.dispatchEvent(new Event('submit', {cancelable: true, bubbles: true}));
}, true);
