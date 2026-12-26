// O picker é um campo de formulário: ao enviar, envia seu código sob o nome dele, e ao resetar, retorna o valor que foi digitado. O exemplo mantém o formulário na página e lista o que ele enviaria.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const form = document.querySelector('#language-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // O exemplo de quadro é isolado sem allow-forms, então o navegador nunca dispara o evento de envio aqui: o exemplo lê a pressão do botão de envio e imprime o que o formulário enviaria. Em uma página, escute o evento de envio diretamente.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `language=${new FormData(form).get('language')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'valor novamente de'));
};

initialize();
