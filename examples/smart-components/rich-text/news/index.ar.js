// النموذج يرسل HTML تنظيفها تحت name الحقل؛ change يصل عندما يترك focus الحقل بأكمله.
const initialize = async () => {
  await customElements.whenDefined('sf-input-rich');
  const form = document.querySelector('#rich-text-news');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  const body = form.querySelector('sf-input-rich[name="body"]');
  body.addEventListener('change', () => docara.example.log('change', {value: body.value}));
  // قد لا يكون الإطار المثال submit نموذجًا ، لذلك يقوم الزر بفحص الحقول وتسجيل ما سيرسله النموذج.
  form.querySelector('[data-example-send]').addEventListener('click', () => {
    docara.example.log('FormData', Object.fromEntries(new FormData(form)));
  });
};

initialize();
