// A tecla Enter é pressionada para enviar. O botão de envio envia o formulário da mesma forma que qualquer botão de envio.
const initialize = async () => {
  await customElements.whenDefined('sf-button-icon');
  const form = document.querySelector('#icon-buttons-search');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  for (const button of document.querySelectorAll('sf-button-icon[data-action]')) {
    button.onClick(() => docara.example.log('click', button.getAttribute('aria-label')));
  }
  // O exemplo de quadro é isolado sem allow-forms, então o navegador nunca dispara o evento de envio aqui: o exemplo lê a pressão do botão de envio e imprime o que o formulário enviaria. Em uma página, escute o evento de envio diretamente.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `${form.getAttribute('action')}, q=${form.querySelector('sf-input').value}`);
  });
};

initialize();
