// Im Modus drill steht der Wert unter dem Namen. Die Auswahl öffnet sich im selben Panel mit Rücknavigation. Ein Schalter bleibt in der Zeile.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
