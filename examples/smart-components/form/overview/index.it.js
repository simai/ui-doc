const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-button');
  const saved = document.querySelector('#form-button-saved');

  // Dopo la convalida, value contiene i campi che il modulo invierebbe.
  form.addEventListener('sf-form-submit', (event) => {
    saved.textContent = `Salvato: ${JSON.stringify(event.detail.value)}`;
  });
  form.addEventListener('sf-form-invalid', (event) => {
    saved.textContent = `Correggi i campi: ${event.detail.fields.join(', ')}.`;
  });
};

start();

// Il frame della documentazione può impedire l’invio nativo del modulo.
// Solo per questa demo, inoltriamo il clic come evento submit.
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('sf-form [type="submit"]');
  if (!button) return;
  event.preventDefault();
  button.form?.dispatchEvent(new Event('submit', {cancelable: true, bubbles: true}));
}, true);
