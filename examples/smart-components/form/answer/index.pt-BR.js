const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-survey');
  // O formulário aguarda a resposta. Quando ela chega, a aplicação define o resultado.
  form.addEventListener('sf-form-answer', (event) => {
    setTimeout(() => {
      form.setAttribute('state', event.detail.accepted ? 'accepted' : 'declined');
    }, 800);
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
