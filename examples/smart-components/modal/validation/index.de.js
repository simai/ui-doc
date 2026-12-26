// Beide Listener ermitteln das sichtbare Feld am Dokument aus dem Ereignis.
// SF.Input.setState aktualisiert so die gerenderte Kopie des Formulars.
const HINT = 'Die Einladung wird an diese Adresse gesendet';

const checkEmail = (input) => {
  let message = '';
  if (input.validity.valueMissing) message = 'Geben Sie eine E-Mail-Adresse ein';
  else if (input.validity.typeMismatch) message = 'Verwenden Sie eine Adresse wie name@example.org';

  SF.Input.setState(input, message
    ? { invalid: true, errorMessage: message }
    : { invalid: false, errorMessage: HINT });
  return !message;
};

// Ein Feld wird beim Verlassen geprüft, wenn es eine Eingabe oder bereits einen Fehler enthält.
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
    `Einladung an ${input.value} gesendet.`;
  form.reset();
  SF.Input.setState(input, { invalid: false, errorMessage: HINT });
  // close() gibt den Fokus an den Auslöser zurück.
  document.querySelector('sf-modal[modal-id="smart-modal-validation"]').close();
};

// Im isolierten Beispielrahmen sind native Formularübermittlungen gesperrt.
// Auch bei Aktivierung per Eingabetaste erzeugt die Submit-Schaltfläche einen Klick.
document.addEventListener('click', (event) => {
  const button = event.target.closest('button[type="submit"]');
  const form = button?.form;
  if (!form?.matches('[data-modal-form="invite"]')) return;
  event.preventDefault();
  invite(form);
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.matches('[data-modal-form="invite"]')) return;
  event.preventDefault();
  invite(form);
});
