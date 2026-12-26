// Un bouton ouvre le panneau. Les choix ouvrent un niveau, les interrupteurs restent en ligne.
// Le journal consigne la demande (change) puis la modification effective (changed).

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
