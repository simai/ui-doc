// بدون href ، تكون الصحافة هي التطبيق: فهو يلغي الطلب ، ويضبط state  —  "التحضير" أثناء قيامه ببناء الملف ، ثم يعطي الحجم ، href و state  —  "ready" ؛ العنصر يجلب الملف الذي ضغط عليه الشخص لمرة واحدة.
const buildReport = () => new Promise((done) => setTimeout(() => done(
  'ترتيب؛ تاريخ؛ المبلغ, روبل\n1040;03.11.2026;12500\n1041;04.11.2026;8900\n1042;05.11.2026;440000\n',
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
    // حجم الملف المبني معروف هنا: مع تعيين file-size العنصر لا يطلب عنوان لذلك.
    file.setAttribute('file-size', `${report.size} ب`);
    file.setAttribute('href', URL.createObjectURL(report));
    file.setAttribute('state', 'ready');
    docara.example.log('state', 'ready');
  });
};

initialize();
