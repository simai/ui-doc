const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  // Un champ masqué par ses conditions ne figure pas dans les valeurs envoyées.
  document.querySelector('#form-delivery').addEventListener('sf-form-submit', (event) => {
    console.log('Envoyer:', event.detail.value);
  });
};

start();

// Ce cadre de documentation bloque l’envoi natif du formulaire. Ici, le clic sur le bouton déclenche donc explicitement submit. Sur un site, le navigateur s’en charge.
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('sf-form [type="submit"]');
  if (!button) return;
  event.preventDefault();
  button.form?.dispatchEvent(new Event('submit', {cancelable: true, bubbles: true}));
}, true);
