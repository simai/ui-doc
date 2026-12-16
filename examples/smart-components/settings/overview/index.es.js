// Un botón abre el panel; un taladro de elección, un interruptor gira en su fila. El registro lista la petición (cambio) y el hecho (cambio).

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
