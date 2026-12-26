// O botão de envio envia seu nome e valor juntamente com o formulário; onClick retorna o elemento e loading mantém a largura do botão enquanto o processo executa.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  const form = document.querySelector('#buttons-form');
  const exporter = document.querySelector('#buttons-form-export');
  if (!form || !exporter || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // O exemplo de quadro é isolado sem allow-forms, então o navegador nunca dispara o evento submit aqui: o exemplo lê a pressão de um botão de envio e imprime o que o formulário enviaria. Em uma página, escute o evento de envio propriamente dito.
  form.addEventListener('click', (event) => {
    const submitter = event.target.closest('button[type="submit"]');
    if (!submitter) return;
    event.preventDefault();
    const data = new FormData(form, submitter);
    docara.example.log('submit', `intent=${data.get('intent')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'Formulário limpo'));
  exporter.onClick(() => {
    if (exporter.hasAttribute('loading')) return;
    docara.example.log('click', 'Exportar — loading');
    exporter.setAttribute('loading', '');
    setTimeout(() => {
      exporter.removeAttribute('loading');
      docara.example.log('Pronto', 'loading desmarcado');
    }, 1500);
  });
};

initialize();
