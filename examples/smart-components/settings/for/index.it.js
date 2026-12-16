// for indica un pulsante collocato fuori dal componente. Il pannello si apre sotto quel pulsante.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
