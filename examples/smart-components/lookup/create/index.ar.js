// تنشئ الصفحة العلامة ، كما يفعل الخادم: بعد لحظة يجيب مع العنصر الجديد ، الذي يختاره الحقل ؛ تم رفض name فارغ.
const initializeCreateExample = async () => {
  await customElements.whenDefined('sf-input-lookup');
  const field = document.getElementById('lookup-create');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('sf-input-lookup-create', (event) => {
    const {text, respond} = event.detail;
    respond(new Promise((resolve) => {
      setTimeout(() => resolve(text.length < 2
        ? {error: 'يجب أن يحتوي اسم التسمية على حرفين على الأقل.'}
        : {value: `tag-${Date.now()}`, label: text, icon: 'sell'}), 500);
    }));
  });
};

initializeCreateExample();
