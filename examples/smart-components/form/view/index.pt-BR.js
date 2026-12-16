const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-contact');
  // “Editar” abre os campos. O envio retorna à visualização se não for cancelado.
  form.addEventListener('sf-form-submit', (event) => {
    console.log('Salvar no servidor:', event.detail.value);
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
