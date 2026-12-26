// El modal muestra una copia del formulario de la ranura, por lo que ambos oyentes se sientan en el documento y toman el campo del evento: llegan a cualquier copia se muestra. SF.Input.setState trabaja en esa copia como en cualquier otro campo.
const HINT = 'Enviaremos la invitación a esta dirección';

const checkEmail = (input) => {
  let message = '';
  if (input.validity.valueMissing) message = 'Introduce tu correo';
  else if (input.validity.typeMismatch) message = 'La dirección debe tener el formato name@example.com';

  SF.Input.setState(input, message
    ? { invalid: true, errorMessage: message }
    : { invalid: false, errorMessage: HINT });
  return !message;
};

// Dejar el campo lo comprueba una vez que se escribe algo, o cuando ya muestra un error, por lo que una persona que sólo abrió la ventana no es regañada.
document.addEventListener('focusout', (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || !input.closest('[data-modal-form="invite"]')) return;
  if (!input.value && !input.classList.contains('error')) return;
  checkEmail(input);
});

const invite = (form) => {
  const input = form.elements.email;
  if (!checkEmail(input)) {
    input.focus();
    return;
  }

  document.querySelector('#smart-modal-validation-result').textContent =
    `Invitación enviada a ${input.value}`;
  form.reset();
  SF.Input.setState(input, { invalid: false, errorMessage: HINT });
  // close() devuelve el enfoque al botón que abrió la ventana.
  document.querySelector('sf-modal[modal-id="smart-modal-validation"]').close();
};

document.addEventListener('click', (event) => {
  const button = event.target.closest('button[type="submit"]');
  if (!button?.form?.matches('[data-modal-form="invite"]')) return;
  event.preventDefault();
  invite(button.form);
});

document.addEventListener('submit', (event) => {
  if (!event.target.matches('[data-modal-form="invite"]')) return;
  event.preventDefault();
  invite(event.target);
});
