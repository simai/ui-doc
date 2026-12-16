// taladro: el valor está bajo el nombre; una prensa abre las opciones en el mismo panel con un camino de regreso. Un interruptor permanece en su fila.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
