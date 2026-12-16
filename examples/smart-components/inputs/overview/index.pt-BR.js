// A página valida os campos no envio. Quando encontra um erro, define invalid e a mensagem correspondente. Ao corrigir o valor e sair do campo, a página remove o erro.
const MESSAGES = {
  name: 'Digite seu nome e sobrenome',
  email: 'Digite o endereço completo, por exemplo, nome@empresa.example',
};

const check = (field) => {
  const input = field.getInputElement();
  const valid = input ? input.checkValidity() : true;
  field.toggleAttribute('invalid', !valid);
  field.setAttribute('error-message', valid ? '' : (MESSAGES[field.getAttribute('name')] ?? 'Verifique o valor'));
  return valid;
};

const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const form = document.querySelector('#inputs-signup');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  const fields = [...form.querySelectorAll('sf-input')];
  form.addEventListener('change', (event) => {
    const field = event.target.closest('sf-input');
    if (!field) return;
    docara.example.log('change', {name: field.getAttribute('name'), value: field.value});
    if (field.hasAttribute('invalid')) check(field);
  });
  // O quadro do exemplo não permite o envio de formulários. O botão valida os campos e registra os dados que seriam enviados.
  form.querySelector('[data-example-send]').addEventListener('click', () => {
    const valid = fields.map(check).every(Boolean);
    docara.example.log('FormData', valid ? Object.fromEntries(new FormData(form)) : {valid: false});
    if (!valid) fields.find((field) => field.hasAttribute('invalid'))?.focus();
  });
};

initialize();
