// theme-cycle change le thème via SF.Loader. Cet exemple possède son propre thème (theme_switch=true sur la page) : une pression change uniquement le thème de l’exemple, puis change signale le nouveau thème.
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
