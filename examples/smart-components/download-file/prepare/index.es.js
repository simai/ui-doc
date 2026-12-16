// Sin href, la aplicación intercepta la solicitud, usa state="preparing" mientras genera el archivo y después establece su tamaño, href y state="ready". El componente realiza una sola descarga.
const buildReport = () => new Promise((done) => setTimeout(() => done(
  'Pedido;Fecha;Importe, RUB\n1040;03.11.2026;12500\n1041;04.11.2026;8900\n1042;05.11.2026;440000\n',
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
    // La aplicación conoce el tamaño del archivo generado. Si se indica file-size, el componente evita consultarlo en el servidor.
    file.setAttribute('file-size', `${report.size} B`);
    file.setAttribute('href', URL.createObjectURL(report));
    file.setAttribute('state', 'ready');
    docara.example.log('state', 'ready');
  });
};

initialize();
