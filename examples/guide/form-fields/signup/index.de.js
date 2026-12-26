const form = document.querySelector('#signup-form');
const messages = {
  name: 'Geben Sie Ihren Namen ein',
  email: 'Geben Sie die vollständige E-Mail-Adresse ein, zum Beispiel alex@example.com',
  password: 'Das Passwort muss mindestens acht Zeichen lang sein',
};

const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', () => {
  const fields = [...form.querySelectorAll('.sf-input input')];
  const hintOf = (input) => {
    const field = input.closest('.sf-input');
    return field.dataset.hint ?? field.querySelector('.sf-input-hint-text-wrap')?.textContent ?? '';
  };
  const hints = new Map(fields.map((input) => [input, hintOf(input)]));

  const check = (input) => {
    const valid = input.checkValidity();
    SF.Input.setState(input, valid
      ? {invalid: false, errorMessage: hints.get(input)}
      : {invalid: true, errorMessage: messages[input.name]});
    return valid;
  };

  fields.forEach((input) => input.addEventListener('blur', () => check(input)));

  form.addEventListener('submit', (event) => {
    const invalid = fields.filter((input) => !check(input));
    // Das Beispiel versendet keine Daten. Es zeigt an, was übermittelt würde.
    event.preventDefault();
    const result = form.querySelector('#signup-result');
    if (invalid.length) {
      result.textContent = '';
      invalid[0].focus();
      return;
    }
    result.textContent = `Alle Angaben sind gültig. Das Formular würde mit folgender E-Mail-Adresse gesendet: ${form.elements.email.value}.`;
  });
}));

// Der eingebettete Dokumentationsrahmen darf keine Formulare versenden.
// Damit der Browser das Absenden trotzdem meldet, fordert der Klick das Absenden am Formular an.
// Auf einer normalen Website übernimmt der Browser das selbst.
form.querySelector('[type="submit"]').addEventListener('click', (event) => {
  event.preventDefault();
  form.dispatchEvent(new Event('submit', {cancelable: true}));
});
