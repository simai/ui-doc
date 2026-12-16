const form = document.querySelector('#signup-form');
const messages = {
  name: 'Saisissez votre nom.',
  email: 'Saisissez une adresse e-mail complète, par exemple nom@example.com.',
  password: 'Le mot de passe doit contenir au moins huit caractères.',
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
    // Dans cet exemple, le formulaire affiche le résultat sans transmettre de données.
    event.preventDefault();
    const result = form.querySelector('#signup-result');
    if (invalid.length) {
      result.textContent = '';
      invalid[0].focus();
      return;
    }
    result.textContent = `Tous les champs sont valides. Le formulaire serait envoyé pour ${form.elements.email.value}.`;
  });
}));

// Le cadre de démonstration interdit les envois de formulaire. Le clic déclenche
// ici l’événement submit ; ce code est superflu sur un site ordinaire.
form.querySelector('[type="submit"]').addEventListener('click', (event) => {
  event.preventDefault();
  form.dispatchEvent(new Event('submit', {cancelable: true}));
});
