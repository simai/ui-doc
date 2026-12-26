// Die Anwendung erzeugt den Bestellexport und übergibt URL und tatsächliche Dateigröße.
const buildReport = () => new Promise((done) => setTimeout(() => done(
  'Bestellung;Datum;Betrag in EUR\n1040;03.11.2026;125,00\n1041;04.11.2026;89,00\n1042;05.11.2026;4400,00\n',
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
    file.setAttribute('file-size', `${report.size} B`);
    file.setAttribute('href', URL.createObjectURL(report));
    file.setAttribute('state', 'ready');
    docara.example.log('state', 'ready');
  });
};

initialize();
