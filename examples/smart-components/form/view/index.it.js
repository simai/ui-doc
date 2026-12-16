const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-contact');
  // «Modifica» apre i campi; un submit non annullato riporta alla visualizzazione.
  form.addEventListener('sf-form-submit', (event) => {
    console.log('Salva nel server:', event.detail.value);
  });
};

start();

// Solo nella demo: il frame della documentazione può impedire l’invio nativo del modulo.
// In questo caso il browser non emette submit. Il clic sul pulsante viene quindi
// inoltrato al modulo come evento submit, come accadrebbe sul sito.
// Questa parte serve solo nella demo.
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('sf-form [type="submit"]');
  if (!button) return;
  event.preventDefault();
  button.form?.dispatchEvent(new Event('submit', {cancelable: true, bubbles: true}));
}, true);
