const form = document.querySelector('#signup-form');
const messages = {
  name: 'Introduce tu nombre',
  email: 'Introduce la dirección completa, por ejemplo ivan@example.com',
  password: 'La contraseña debe tener al menos ocho caracteres',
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
    // El ejemplo muestra qué se enviaría sin realizar una solicitud.
    event.preventDefault();
    const result = form.querySelector('#signup-result');
    if (invalid.length) {
      result.textContent = '';
      invalid[0].focus();
      return;
    }
    result.textContent = `Todos los campos son válidos. El formulario se enviaría al servidor para ${form.elements.email.value}.`;
  });
  form.querySelector('[type="submit"]').disabled = false;
}));

// El marco de documentación puede impedir el envío y el evento submit.
// El botón emite el evento para reproducir aquí la interacción normal.
// En un sitio independiente se puede omitir este controlador.
form.querySelector('[type="submit"]').addEventListener('click', (event) => {
  event.preventDefault();
  form.dispatchEvent(new Event('submit', {cancelable: true}));
});
