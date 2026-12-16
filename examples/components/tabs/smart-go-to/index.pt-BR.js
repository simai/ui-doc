const initialize = async () => {
  await customElements.whenDefined('sf-tabs');
  const tabs = document.querySelector('#tabs-go-to');
  const state = document.querySelector('#tabs-go-to-state');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';

  // O switch da pessoa: o manipulador recebe o número da nova aba.
  tabs.onTabChange((current) => { state.textContent = `O homem abriu a guia ${current}`; });
  // goTo() retorna um resultado e envia nenhum evento.
  document.querySelector('#tabs-go-to-history').addEventListener('click', () => {
    const {outcome, reason} = tabs.goTo(2);
    state.textContent = `goTo(2): ${outcome}${reason ? `, ${reason}` : ''}`;
  });
};

initialize();
