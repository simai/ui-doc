// The page plays the host: it keeps the person's arrangement and gives it back.
const initializeConfigurableTabs = async () => {
  const tabs = document.querySelector('#tabs-configurable');
  const log = document.querySelector('#tabs-configurable-log');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-tabs');
  tabs.setItems([
    {key: 'overview', label: 'Overview', icon: 'dashboard', pinned: true},
    {key: 'monitoring', label: 'Monitoring', icon: 'monitoring'},
    {key: 'disks', label: 'Disks', icon: 'hard_drive', count: 3},
    {key: 'network', label: 'Network', icon: 'lan'},
    {key: 'operations', label: 'Operations', icon: 'history', count: 12},
    {key: 'access', label: 'Access permissions', icon: 'shield_person'},
    {key: 'console', label: 'Serial console', icon: 'terminal'},
  ]);
  let stored = null;
  tabs.addEventListener('sf-tabs-settings-change', ({detail}) => {
    stored = {order: detail.order, hidden: detail.hidden};
    tabs.setSettings(stored);
    log.textContent = `Saved: order ${detail.order.join(', ')}; hidden: ${detail.hidden.join(', ') || 'none'}`;
  });
  tabs.addEventListener('sf-tabs-settings-reset', () => {
    stored = null;
    log.textContent = 'Original order restored';
  });
};
initializeConfigurableTabs();
