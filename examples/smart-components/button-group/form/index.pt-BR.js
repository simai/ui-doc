// O formulário recebe nome=valor da opção escolhida; um grupo desabilitado é ignorado, e ao resetar retorna o valor que o grupo tinha ao ser preenchido.
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const form = document.querySelector('#button-group-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // O exemplo de quadro é isolado sem allow-forms, então o navegador nunca dispara o evento de envio aqui: o exemplo lê a pressão do botão de envio e imprime o que o formulário enviaria. Em uma página, escute o evento de envio diretamente.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    const data = [...new FormData(form)].map(([key, value]) => `${key}=${value}`);
    docara.example.log('submit', data.join(', ') || 'vazio');
  });
  form.addEventListener('reset', () => {
    // O grupo restaura seu valor no seu manipulador de reset: leia após isso.
    setTimeout(() => {
      docara.example.log('reset', `period=${form.querySelector('[name="period"]').value}`);
    });
  });
};

initialize();
