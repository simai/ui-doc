// La finestra mostra una copia del modulo nello slot: il gestore ascolta su document.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.matches('[data-modal-form="feedback"]')) return;
  event.preventDefault();
  const email = new FormData(form).get('email');
  document.querySelector('#smart-modal-form-result').textContent = `Feedback inviato dall’indirizzo ${email}`;
  document.querySelector('sf-modal[modal-id="smart-modal-form"]').close();
});
