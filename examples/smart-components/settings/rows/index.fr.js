// En mode rows, le libellé commence la ligne et le contrôle la termine :
// choix courts côte à côte, interrupteur ou curseur. Tout reste visible.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
