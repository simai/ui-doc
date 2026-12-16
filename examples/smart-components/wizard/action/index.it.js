// Il componente emette sf-wizard-submit. L’applicazione annulla l’evento, avvia il passaggio e ne registra l’esito. Il primo tentativo fallisce per mostrare il comando «Riprova»; il secondo riesce.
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
    step.setAttribute('message', 'Aggiunta dei contatti…');
    attempts += 1;
    setTimeout(() => {
      if (attempts === 1) {
        step.setAttribute('message', 'Il server non ha risposto. Riprova.');
        step.setAttribute('state', 'error');
      } else {
        step.setAttribute('message', 'Aggiunti 124 contatti.');
        step.setAttribute('state', 'done');
      }
    }, 1500);
  });
};

initialize();
