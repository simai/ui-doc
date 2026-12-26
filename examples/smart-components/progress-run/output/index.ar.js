// ملحقات chunk() إلى الإخراج؛ يتبع الجزء أحدث سطر فقط بينما يكون القارئ في نهايته. التنزيل هو طلب قد تلغيه الصفحة لخدمة ملفها الخاص ؛ يخبر التبديل عند فتح الجزء أو إغلاقه.
const initialize = async () => {
  await customElements.whenDefined('sf-progress-run');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const run = document.querySelector('#run-output');
  run.addEventListener('sf-progress-run-toggle', (event) => docara.example.log('sf-progress-run-toggle', event.detail));
  run.addEventListener('sf-progress-run-download', (event) => {
    event.preventDefault();
    docara.example.log('sf-progress-run-download', event.detail);
  });
  let count = 0;
  const timer = setInterval(() => {
    count += 1;
    run.chunk({text: `الملفات المضغوطة: ${count * 40}\n`});
    if (count === 30) clearInterval(timer);
  }, 600);
};

initialize();
