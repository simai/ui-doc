// يسأل رابط value sf-list-description-navigate أولاً: تقوم صفحة بها جهاز توجيه بإلغائه وتذهب إلى هناك بنفسها ؛ هنا يظهر الطلب في log.
const initialize = async () => {
  await customElements.whenDefined('sf-list-description');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.querySelector('sf-list-description').addEventListener('sf-list-description-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-description-navigate', event.detail);
  });
};

initialize();
