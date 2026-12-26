// Die Seite nimmt die Antwort entgegen, setzt aber kein Ergebnis. Der Ladeindikator bleibt sichtbar.
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const confirm = document.querySelector('sf-confirm[data-specimen="pending"]');
  if (!confirm || confirm.dataset.exampleReady === 'true') return;
  confirm.dataset.exampleReady = 'true';
  confirm.confirm();
};

initialize();
