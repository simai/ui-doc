// Il pulsante apre il pannello. Una voce di scelta apre le opzioni, mentre un interruttore cambia stato sulla stessa riga. Il registro mostra la richiesta (change) e la modifica completata (changed).

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
