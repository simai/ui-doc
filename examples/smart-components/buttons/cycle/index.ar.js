// يخطو زر الدورة عبر قيمه على كل ضغطة ويقول الزر الجديد في change. يظهر زر السرعة كل value كنص بجانب الرمز ؛ يظهر زر الفرز كل value كأيقونة خاصة به.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('change', (event) => {
    if (event.target.localName !== 'sf-button') return;
    docara.example.log('change', {previous: event.detail.previous, value: event.detail.value});
  });
};

initialize();
