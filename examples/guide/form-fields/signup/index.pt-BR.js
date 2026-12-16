const form = document.querySelector('#signup-form');
const messages = {
  name: 'Digite seu nome',
  email: 'Digite um endereço de e-mail completo, como ana@example.com',
  password: 'A senha deve ter pelo menos oito caracteres',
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
    // Neste exemplo, o formulário mostra o que seria enviado ao servidor.
    event.preventDefault();
    const result = form.querySelector('#signup-result');
    if (invalid.length) {
      result.textContent = '';
      invalid[0].focus();
      return;
    }
    result.textContent = `Todos os campos são válidos. O formulário seria enviado para ${form.elements.email.value}.`;
  });
  form.querySelector('[type="submit"]').disabled = false;
}));

// Somente neste exemplo: o quadro da documentação pode bloquear o envio do formulário, e o
// navegador pode omitir o evento submit. O botão solicita o envio ao
// formulário, como faria o navegador. Em um site comum, esse trecho é dispensável.
form.querySelector('[type="submit"]').addEventListener('click', (event) => {
  event.preventDefault();
  form.dispatchEvent(new Event('submit', {cancelable: true}));
});
