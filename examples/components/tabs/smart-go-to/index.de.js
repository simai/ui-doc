const initialize = async () => {
  await customElements.whenDefined('sf-tabs');
  const tabs = document.querySelector('#tabs-go-to');
  const state = document.querySelector('#tabs-go-to-state');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';

  // Bei einer Benutzeraktion erhält der Handler die Nummer der neuen Registerkarte.
  tabs.onTabChange((current) => { state.textContent = `Gewählte Registerkarte: ${current}`; });
  // goTo() liefert ein Ergebnis ohne Ereignis.
  document.querySelector('#tabs-go-to-history').addEventListener('click', () => {
    const {outcome, reason} = tabs.goTo(2);
    state.textContent = `goTo(2): ${outcome}${reason ? `, ${reason}` : ''}`;
  });
};

initialize();
