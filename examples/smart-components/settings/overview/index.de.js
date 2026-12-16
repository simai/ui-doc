// Die Schaltfläche öffnet das Panel. Die Auswahl öffnet eine Unterebene, Schalter wirken direkt. Das Protokoll zeigt Anforderung und bestätigte Änderung.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
