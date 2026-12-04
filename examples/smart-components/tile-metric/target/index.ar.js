// البلاط المفتوح هو زر واحد: الصحافة ترسل sf-tile-metric-open مع معرف العنصر ، وتفتح الصفحة التفاصيل نفسها.

const initialize = async () => {
  await customElements.whenDefined('sf-tile-metric');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-tile-metric-open', (event) => {
    docara.example.log('sf-tile-metric-open', event.detail);
  });
};

initialize();
