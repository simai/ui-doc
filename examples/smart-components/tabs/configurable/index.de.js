// Die Seite speichert die persönliche Anordnung und stellt sie später wieder her.
const initializeConfigurableTabs = async () => {
  const tabs = document.querySelector('#tabs-configurable');
  const log = document.querySelector('#tabs-configurable-log');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-tabs');
  tabs.setItems([
    {key: 'overview', label: 'Übersicht', icon: 'dashboard', pinned: true},
    {key: 'monitoring', label: 'Monitoring', icon: 'monitoring'},
    {key: 'disks', label: 'Datenträger', icon: 'hard_drive', count: 3},
    {key: 'network', label: 'Netzwerk', icon: 'lan'},
    {key: 'operations', label: 'Vorgänge', icon: 'history', count: 12},
    {key: 'access', label: 'Zugriffsrechte', icon: 'shield_person'},
    {key: 'console', label: 'Serielle Konsole', icon: 'terminal'},
  ]);
  let stored = null;
  tabs.addEventListener('sf-tabs-settings-change', ({detail}) => {
    stored = {order: detail.order, hidden: detail.hidden};
    log.textContent = `Gespeicherte Reihenfolge: ${detail.order.join(', ')}. Ausgeblendet: ${detail.hidden.join(', ') || 'keine'}`;
  });
  tabs.addEventListener('sf-tabs-settings-reset', () => {
    stored = null;
    log.textContent = 'Ursprüngliche Reihenfolge wiederhergestellt';
  });
};
initializeConfigurableTabs();
