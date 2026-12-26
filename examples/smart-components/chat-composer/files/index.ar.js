// يحاكي المضيف حالات تجهيز المرفقات الثلاث.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-composer');
  const composer = document.querySelector('#chat-composer-files');
  if (!composer || composer.dataset.exampleReady === 'true') return;
  composer.dataset.exampleReady = 'true';
  composer.files = [
    {id: 'att_1', localId: 'f1', name: 'العقد.pdf', bytes: 48213, progress: null, error: ''},
    {localId: 'f2', name: 'دليل الإجراءات.docx', bytes: 1572864, progress: 0.4, error: ''},
    {localId: 'f3', name: 'نسخة ممسوحة.pdf', bytes: 2048, progress: null, error: 'تعذّر التعرّف إلى الملف كمستند'},
  ];
};

initialize();
