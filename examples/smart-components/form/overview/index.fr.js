const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-button');
  const saved = document.querySelector('#form-button-saved');

  // « Enregistrer » a validé tous les champs. value contient les valeurs que le formulaire enverrait.
  form.addEventListener('sf-form-submit', (event) => {
    saved.textContent = `Enregistré: ${JSON.stringify(event.detail.value)}`;
  });
  form.addEventListener('sf-form-invalid', (event) => {
    saved.textContent = `Corrigez les champs indiqués: ${event.detail.fields.join(', ')}.`;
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
