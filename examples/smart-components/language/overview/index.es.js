// Los recolectores sólo cambian su valor aquí (apply="none"): el ejemplo enumera el cambio que cada uno envía en lugar de cambiar la página.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
