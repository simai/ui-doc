// عند ضبط apply="none" تتغير القيمة المختارة فقط. يعرض المثال الحدث من دون تغيير لغة الصفحة.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
