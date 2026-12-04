const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-button');
  const saved = document.querySelector('#form-button-saved');

  // «Speichern» found every field right: value is what the form would send.
  form.addEventListener('sf-form-submit', (event) => {
    saved.textContent = `bewahrt: ${JSON.stringify(event.detail.value)}`;
  });
  form.addEventListener('sf-form-invalid', (event) => {
    saved.textContent = `Reparieren Sie die Felder: ${event.detail.fields.join(', ')}.`;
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
