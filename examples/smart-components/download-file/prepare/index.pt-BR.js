// Sem href, o clique é o responsável pela aplicação: cancela a requisição, define o estado como "preparing" enquanto constrói o arquivo, depois informa o tamanho, o href e o estado como "ready"; o elemento recupera o arquivo que foi solicitado pelo usuário apenas uma vez.
const buildReport = () => new Promise((done) => setTimeout(() => done(
  'Pedido;Data;Valor (R$)\n1040;03/11/2026;12500\n1041;04/11/2026;8900\n1042;05/11/2026;440000\n',
), 1200));

const initialize = async () => {
  await customElements.whenDefined('sf-file-download');
  const file = document.querySelector('#download-file-report');
  if (!file || file.dataset.exampleReady === 'true') return;
  file.dataset.exampleReady = 'true';
  file.addEventListener('sf-file-download-request', async (event) => {
    docara.example.log('sf-file-download-request', event.detail);
    if (file.getAttribute('href')) return;
    event.preventDefault();
    file.setAttribute('state', 'preparing');
    docara.example.log('state', 'preparing');
    const text = await buildReport();
    const report = new Blob([text], {type: 'text/csv;charset=utf-8'});
    // O tamanho do arquivo compilado é conhecido aqui: com o tamanho do arquivo definido, o elemento não solicita o endereço para isso.
    file.setAttribute('file-size', `${report.size} B`);
    file.setAttribute('href', URL.createObjectURL(report));
    file.setAttribute('state', 'ready');
    docara.example.log('state', 'ready');
  });
};

initialize();
