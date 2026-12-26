// input، ثم change، مرة واحدة لكل الصحافة؛ detail يحمل value الجديد، قائمة القيم، الخيار الضغط وما إذا كان يتم اختياره الآن.
const initialize = async () => {
  await customElements.whenDefined('sf-input-choice');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const field = document.querySelector('#choice-events');
  for (const type of ['input', 'change']) {
    field.addEventListener(type, (event) => {
      const {value, values, item, checked} = event.detail ?? {};
      docara.example.log(type, {value, values, item: item?.value, checked});
    });
  }
};

initialize();
