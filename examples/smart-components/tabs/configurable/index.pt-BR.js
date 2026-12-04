// A página atua como anfitrião: ela mantém a organização da pessoa e a devolve.
const initializeConfigurableTabs = async () => {
  const tabs = document.querySelector('#tabs-configurable');
  const log = document.querySelector('#tabs-configurable-log');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-tabs');
  tabs.setItems([
    {key: 'overview', label: 'Visão geral', icon: 'dashboard', pinned: true},
    {key: 'monitoring', label: 'Monitoramento', icon: 'monitoring'},
    {key: 'disks', label: 'Discos', icon: 'hard_drive', count: 3},
    {key: 'network', label: 'Rede', icon: 'lan'},
    {key: 'operations', label: 'Operações', icon: 'history', count: 12},
    {key: 'access', label: 'Permissões de acesso', icon: 'shield_person'},
    {key: 'console', label: 'Consoletre de série', icon: 'terminal'},
  ]);
  let stored = null;
  tabs.addEventListener('sf-tabs-settings-change', ({detail}) => {
    stored = {order: detail.order, hidden: detail.hidden};
    tabs.setSettings(stored);
    log.textContent = `Salvo: ordem ${detail.order.join(', ')}; Oculto: ${detail.hidden.join(', ') || 'nenhum'}`;
  });
  tabs.addEventListener('sf-tabs-settings-reset', () => {
    stored = null;
    log.textContent = 'Ordem redefinida para o original';
  });
};
initializeConfigurableTabs();
