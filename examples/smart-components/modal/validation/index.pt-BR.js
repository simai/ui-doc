// O modal exibe uma cópia do formulário do slot, então ambos os listeners estão no documento e obtêm o campo do evento: eles atingem a cópia que está sendo exibida. O SF.Input.setState funciona nessa cópia da mesma forma que em qualquer outro campo.
const HINT = 'O convite será enviado para este endereço';

const checkEmail = (input) => {
  let message = '';
  if (input.validity.valueMissing) message = 'Informe o e-mail';
  else if (input.validity.typeMismatch) message = 'O endereço deve ter o formato name@example.com';

  SF.Input.setState(input, message
    ? { invalid: true, errorMessage: message }
    : { invalid: false, errorMessage: HINT });
  return !message;
};

// Deixa a verificação do campo acontecer apenas quando algo é digitado, ou quando já exibe um erro, para que uma pessoa que apenas abriu a janela não seja repreendida.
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
    `Convite enviado para ${input.value}`;
  form.reset();
  SF.Input.setState(input, { invalid: false, errorMessage: HINT });
  // close() retorna o foco para o botão que abriu a janela.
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
