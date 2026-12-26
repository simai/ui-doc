// 没有 href 时由应用处理点击。应用阻止默认请求，生成期间设置 state="preparing"，然后设置大小、href 和 state="ready"。组件会下载用户选择的文件一次。
const buildReport = () => new Promise((done) => setTimeout(() => done(
  '订单;日期;金额（元）\n1040;2026-11-03;1250\n1041;2026-11-04;890\n1042;2026-11-05;44000\n',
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
    // 文件生成后已知其大小。设置 file-size 后，组件无需另行查询。
    file.setAttribute('file-size', `${report.size} 字节`);
    file.setAttribute('href', URL.createObjectURL(report));
    file.setAttribute('state', 'ready');
    docara.example.log('state', 'ready');
  });
};

initialize();
