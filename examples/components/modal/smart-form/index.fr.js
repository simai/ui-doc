// Le dialogue affiche une copie du formulaire fourni. Le gestionnaire écoute donc document.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.matches('[data-modal-form="feedback"]')) return;
  event.preventDefault();
  const email = new FormData(form).get('email');
  document.querySelector('#smart-modal-form-result').textContent = `Avis envoyé depuis ${email}`;
  document.querySelector('sf-modal[modal-id="smart-modal-form"]').close();
});
