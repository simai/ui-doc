// A página valida a solicitação no envio e remove o erro depois que a pessoa corrige o texto e sai do campo.
const MESSAGES = {
  subject: 'Informe um assunto para que possamos localizar a solicitação',
  details: 'Descreva o que aconteceu em pelo menos 20 caracteres',
};

const check = (field) => {
  const native = field.querySelector('input, textarea');
  const valid = native ? native.checkValidity() : true;
  field.toggleAttribute('invalid', !valid);
  field.setAttribute('error-message', valid ? '' : MESSAGES[field.getAttribute('name')]);
  return valid;
};

const initialize = async () => {
  await Promise.all([customElements.whenDefined('sf-input'), customElements.whenDefined('sf-input-textarea')]);
  const form = document.querySelector('#textarea-support');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  const fields = [...form.querySelectorAll('sf-input, sf-input-textarea')];
  form.addEventListener('change', (event) => {
    const field = event.target.closest('sf-input, sf-input-textarea');
    if (!field) return;
    docara.example.log('change', {name: field.getAttribute('name'), length: field.value.length});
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
