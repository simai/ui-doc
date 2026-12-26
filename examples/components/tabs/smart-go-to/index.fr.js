const initialize = async () => {
  await customElements.whenDefined('sf-tabs');
  const tabs = document.querySelector('#tabs-go-to');
  const state = document.querySelector('#tabs-go-to-state');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';

  // Lors d’une sélection par l’utilisateur, le gestionnaire reçoit l’indice du nouvel onglet.
  tabs.onTabChange((current) => { state.textContent = `Onglet ouvert par l’utilisateur ${current}`; });
  // goTo() renvoie son résultat sans émettre d’événement.
  document.querySelector('#tabs-go-to-history').addEventListener('click', () => {
    const {outcome, reason} = tabs.goTo(2);
    state.textContent = `goTo(2): ${outcome}${reason ? `, ${reason}` : ''}`;
  });
};

initialize();
