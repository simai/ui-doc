// ويشارك الحقل في شكل أجهزة الراديو الأصلية وصناديق الاختيار: واحد entry لخيار واحد، واحد entry لكل value لعدة، لا شيء عندما يتم اختيار أي شيء؛ توقف المطلوبة submit حتى يتم اختيار بطاقة.
const initialize = async () => {
  await customElements.whenDefined('sf-input-choice');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const form = document.querySelector('#choice-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    docara.example.log('submit', {delivery: data.getAll('delivery'), targets: data.getAll('targets')});
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'القيم المستعادة من السمة value'));
};

initialize();
