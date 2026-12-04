// La page joue le rôle de l’hôte. Elle conserve l’ordre choisi et le réapplique.
const initializeConfigurableTabs = async () => {
  const tabs = document.querySelector('#tabs-configurable');
  const log = document.querySelector('#tabs-configurable-log');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-tabs');
  tabs.setItems([
    {key: 'overview', label: 'Vue d’ensemble', icon: 'dashboard', pinned: true},
    {key: 'monitoring', label: 'Surveillance', icon: 'monitoring'},
    {key: 'disks', label: 'Disques', icon: 'hard_drive', count: 3},
    {key: 'network', label: 'Réseau', icon: 'lan'},
    {key: 'operations', label: 'Opérations', icon: 'history', count: 12},
    {key: 'access', label: 'Droits d’accès', icon: 'shield_person'},
    {key: 'console', label: 'Console série', icon: 'terminal'},
  ]);
  let stored = null;
  tabs.addEventListener('sf-tabs-settings-change', ({detail}) => {
    stored = {order: detail.order, hidden: detail.hidden};
    tabs.setSettings(stored);
    log.textContent = `Ordre enregistré ${detail.order.join(', ')}; masqués: ${detail.hidden.join(', ') || 'aucun'}`;
  });
  tabs.addEventListener('sf-tabs-settings-reset', () => {
    stored = null;
    log.textContent = 'Ordre initial rétabli';
  });
};
initializeConfigurableTabs();
