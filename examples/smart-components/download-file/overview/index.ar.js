// ملفان يكمنان في عنوان: يربط تنزيلات المتصفح. الثالث الذي يبنيه التطبيق عندما يُطلب منه: يحدد state  —  "التحضير" ، ثم الحجم ، و href و state  —  "ready" ، ويجلب العنصر الملف مرة واحدة.
const initialize = async () => {
  await customElements.whenDefined('sf-file-download');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const act = document.querySelector('#download-file-act');
  document.addEventListener('sf-file-download-download', (event) => {
    docara.example.log('sf-file-download-download', event.detail);
    if (event.target.closest('sf-file-download') !== act || act.getAttribute('href')) return;
    event.preventDefault();
    act.setAttribute('state', 'preparing');
    setTimeout(() => {
      const text = 'تاريخ؛ وثيقة؛ المبلغ, روبل\n01.11.2026;الفاتورة: 1042;440000\n05.11.2026;الدفع;440000\n';
      const file = new Blob([text], {type: 'text/csv;charset=utf-8'});
      // يعرف التطبيق حجم ما قام ببنائه: مع تعيين file-size العنصر لا يطلب عنوان لذلك.
      act.setAttribute('file-size', `${file.size} ب`);
      act.setAttribute('href', URL.createObjectURL(file));
      act.setAttribute('state', 'ready');
    }, 1200);
  });
};

initialize();
