// theme-cycle alterna o tema da página através do SF.Loader. Este exemplo possui um tema próprio (theme_switch=true na página), então ao ser pressionado, altera o tema apenas do exemplo e indica o novo tema no campo change.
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
