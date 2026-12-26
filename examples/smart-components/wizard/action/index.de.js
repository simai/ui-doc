// Die Anwendung fängt sf-wizard-submit ab, markiert den Schritt als laufend und trägt das Ergebnis ein.
// Der erste Versuch schlägt fehl, der zweite gelingt.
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
    step.setAttribute('message', 'Kontakte werden hinzugefügt …');
    attempts += 1;
    setTimeout(() => {
      if (attempts === 1) {
        step.setAttribute('message', 'Der Server hat nicht geantwortet. Versuchen Sie es erneut.');
        step.setAttribute('state', 'error');
      } else {
        step.setAttribute('message', '124 Kontakte hinzugefügt.');
        step.setAttribute('state', 'done');
      }
    }, 1500);
  });
};

initialize();
