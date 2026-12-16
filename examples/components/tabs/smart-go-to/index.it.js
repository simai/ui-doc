const initialize = async () => {
  await customElements.whenDefined('sf-tabs');
  const tabs = document.querySelector('#tabs-go-to');
  const state = document.querySelector('#tabs-go-to-state');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';

  // Quando l’utente cambia scheda, il gestore riceve il numero della nuova scheda.
  tabs.onTabChange((current) => { state.textContent = `L'uomo aprì la ciglia ${current}`; });
  // goTo() restituisce un esito senza emettere eventi.
  document.querySelector('#tabs-go-to-history').addEventListener('click', () => {
    const {outcome, reason} = tabs.goTo(2);
    state.textContent = `goTo(2): ${outcome}${reason ? `, ${reason}` : ''}`;
  });
};

initialize();
