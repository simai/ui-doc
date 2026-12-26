// La finestra mostra una copia del modulo nello slot. I due gestori ascoltano document
// e ricavano il campo dall’evento, per operare sulla copia visibile.
// SF.Input.setState agisce sulla copia come su qualsiasi campo.
const HINT = 'L’invito verrà inviato a questo indirizzo';

const checkEmail = (input) => {
  let message = '';
  if (input.validity.valueMissing) message = 'Inserisci un indirizzo email';
  else if (input.validity.typeMismatch) message = 'Usa il formato nome@example.com';

  SF.Input.setState(input, message
    ? { invalid: true, errorMessage: message }
    : { invalid: false, errorMessage: HINT });
  return !message;
};

// Il campo viene convalidato all’uscita se contiene del testo o se
// mostra già un errore. Aprire la finestra senza toccare il campo non genera avvisi.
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
    `Invito inviato a ${input.value}`;
  form.reset();
  SF.Input.setState(input, { invalid: false, errorMessage: HINT });
  // close() riporta il focus sul pulsante che ha aperto la finestra.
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
