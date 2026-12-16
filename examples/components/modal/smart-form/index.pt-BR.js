// O modal exibe uma cópia do formulário do slot, por isso o manipulador ouve no documento.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.matches('[data-modal-form="feedback"]')) return;
  event.preventDefault();
  const email = new FormData(form).get('email');
  document.querySelector('#smart-modal-form-result').textContent = `O comentário foi enviado do endereço ${email}`;
  document.querySelector('sf-modal[modal-id="smart-modal-form"]').close();
});
