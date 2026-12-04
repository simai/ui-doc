const form = document.querySelector('#signup-form');
const messages = {
  name: 'Inserisci il tuo nome',
  email: 'Inserisci l’indirizzo completo, per esempio giulia@example.com',
  password: 'La password deve contenere almeno otto caratteri',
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
    // La demo mostra i dati che verrebbero inviati.
    event.preventDefault();
    const result = form.querySelector('#signup-result');
    if (invalid.length) {
      result.textContent = '';
      invalid[0].focus();
      return;
    }
    result.textContent = `Tutti i campi sono validi. Il modulo verrebbe inviato al server per ${form.elements.email.value}.`;
  });
}));

// Il frame della documentazione non può inviare moduli. Il pulsante genera
// quindi l’evento submit che il browser produrrebbe normalmente nel sito.
form.querySelector('[type="submit"]').addEventListener('click', (event) => {
  event.preventDefault();
  form.dispatchEvent(new Event('submit', {cancelable: true}));
});
