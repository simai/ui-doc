// El modal muestra una copia del formulario del slot, por lo que el controlador escucha los eventos en document.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.matches('[data-modal-form="feedback"]')) return;
  event.preventDefault();
  const email = new FormData(form).get('email');
  document.querySelector('#smart-modal-form-result').textContent = `Comentario enviado desde ${email}`;
  document.querySelector('sf-modal[modal-id="smart-modal-form"]').close();
});
