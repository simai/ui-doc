// Im Zeilenmodus stehen Name und Steuerelement nebeneinander. Kurze Optionen, Schalter und Regler bleiben sichtbar.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
