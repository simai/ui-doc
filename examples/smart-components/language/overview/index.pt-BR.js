// Os pickers só alteram seu valor aqui (apply="none"): o exemplo lista a mudança que cada um envia, em vez de alternar a página.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
