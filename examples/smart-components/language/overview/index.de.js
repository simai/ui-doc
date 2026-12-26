// apply="none" ändert nur den Wert. Das Protokoll zeigt das jeweilige change-Ereignis.
const initialize = async () => {
  await customElements.whenDefined('sf-language');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
