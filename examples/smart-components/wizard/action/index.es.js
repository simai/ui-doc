// El host ejecuta la acción del paso: el asistente envía sf-wizard-submit, el host lo cancela, marca el paso corriendo y escribe el resultado. La primera ejecución falla así que el ejemplo muestra “Retry”; el segundo tiene éxito.
const initialize = async () => {
  await customElements.whenDefined('sf-wizard');
  const wizard = document.querySelector('#wizard-import');
  if (!wizard || wizard.dataset.exampleReady === 'true') return;
  wizard.dataset.exampleReady = 'true';
  let attempts = 0;
  wizard.addEventListener('sf-wizard-submit', (event) => {
    docara.example.log('sf-wizard-submit', {step: event.detail.step, action: event.detail.action});
    if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
    event.preventDefault();
    const step = wizard.querySelector('sf-wizard-step[name="run"]');
    step.setAttribute('state', 'running');
    step.setAttribute('message', 'Agregando contactos…');
    attempts += 1;
    setTimeout(() => {
      if (attempts === 1) {
        step.setAttribute('message', 'El servidor no respondió. Inténtalo de nuevo.');
        step.setAttribute('state', 'error');
      } else {
        step.setAttribute('message', 'Agregado 124 contacto.');
        step.setAttribute('state', 'done');
      }
    }, 1500);
  });
};

initialize();
