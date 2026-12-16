// Le dialogue affiche une copie du formulaire. Les deux gestionnaires écoutent
// document et récupèrent le champ depuis l’événement pour cibler la copie affichée.
// SF.Input.setState s’applique à cette copie comme à tout autre champ.
const HINT = 'L’invitation sera envoyée à cette adresse';

const checkEmail = (input) => {
  let message = '';
  if (input.validity.valueMissing) message = 'Indiquez une adresse électronique';
  else if (input.validity.typeMismatch) message = 'L’adresse doit être au format name@example.com';

  SF.Input.setState(input, message
    ? { invalid: true, errorMessage: message }
    : { invalid: false, errorMessage: HINT });
  return !message;
};

// Validez à la sortie du champ si l’utilisateur a commencé à saisir ou si une erreur
// est déjà affichée, pour laisser un champ encore vierge sans message d’erreur.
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
    `Invitation envoyée à ${input.value}`;
  form.reset();
  SF.Input.setState(input, { invalid: false, errorMessage: HINT });
  // close() rend le focus au bouton qui a ouvert le dialogue.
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
