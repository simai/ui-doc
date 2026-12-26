// href가 없으면 앱에서 요청을 취소하고 파일을 만드는 동안 state="preparing"을 설정합니다. 완성되면 크기, href, state="ready"를 설정하고 요소가 요청된 파일을 한 번 가져옵니다.
const buildReport = () => new Promise((done) => setTimeout(() => done(
  '주문;날짜;금액, RUB\n1040;03.11.2026;12500\n1041;04.11.2026;8900\n1042;05.11.2026;440000\n',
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
    // 완성된 파일 크기를 알고 있으므로 file-size를 지정해 주소에 크기를 다시 요청하지 않습니다.
    file.setAttribute('file-size', `${report.size} B`);
    file.setAttribute('href', URL.createObjectURL(report));
    file.setAttribute('state', 'ready');
    docara.example.log('state', 'ready');
  });
};

initialize();
