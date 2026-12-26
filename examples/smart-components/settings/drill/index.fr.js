// En mode drill, la valeur apparaît sous le libellé. Un clic ouvre les options
// dans le même panneau avec un retour. L’interrupteur reste dans sa ligne.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
