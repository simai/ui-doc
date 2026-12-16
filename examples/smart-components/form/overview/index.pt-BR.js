const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-button');
  const saved = document.querySelector('#form-button-saved');

  // Ao selecionar “Salvar”, todos os campos eram válidos. O valor corresponde ao que o formulário enviaria.
  form.addEventListener('sf-form-submit', (event) => {
    saved.textContent = `Salvo: ${JSON.stringify(event.detail.value)}`;
  });
  form.addEventListener('sf-form-invalid', (event) => {
    saved.textContent = `Corrija os campos: ${event.detail.fields.join(', ')}.`;
  });
};

start();

// O quadro da documentação impede o envio de formulários. Ao clicar no botão, o exemplo reproduz o evento de envio que o navegador dispararia normalmente em um site.
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('sf-form [type="submit"]');
  if (!button) return;
  event.preventDefault();
  button.form?.dispatchEvent(new Event('submit', {cancelable: true, bubbles: true}));
}, true);
