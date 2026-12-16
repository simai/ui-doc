// filas: el nombre al principio, el control al final -- opciones cortas en una fila, un interruptor, un deslizador. Todo se ve a la vez.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
