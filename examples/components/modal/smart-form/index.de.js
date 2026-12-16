// Der Dialog rendert eine Kopie des Formulars. Der Handler lauscht deshalb am Dokument.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.matches('[data-modal-form="feedback"]')) return;
  event.preventDefault();
  const email = new FormData(form).get('email');
  document.querySelector('#smart-modal-form-result').textContent = `Bewertung von ${email} gesendet.`;
  document.querySelector('sf-modal[modal-id="smart-modal-form"]').close();
});
