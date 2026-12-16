// href のないファイルは要求を受けて生成し、サイズと URL を設定して ready に切り替えます。
const buildReport = () => new Promise((done) => setTimeout(() => done(
  '注文番号;日付;金額（円）\n1040;2026/11/03;12500\n1041;2026/11/04;8900\n1042;2026/11/05;440000\n',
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
    // ビルドファイルのサイズはここではわかっています：ファイルサイズを設定することで、要素はそのサイズを問い合わせません。
    file.setAttribute('file-size', `${report.size} バイト`);
    file.setAttribute('href', URL.createObjectURL(report));
    file.setAttribute('state', 'ready');
    docara.example.log('state', 'ready');
  });
};

initialize();
