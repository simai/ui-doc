// La pagina mantiene la disposizione scelta dall’utente e la ripristina nel componente.
const initializeConfigurableTabs = async () => {
  const tabs = document.querySelector('#tabs-configurable');
  const log = document.querySelector('#tabs-configurable-log');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-tabs');
  tabs.setItems([
    {key: 'overview', label: 'Panoramica', icon: 'dashboard', pinned: true},
    {key: 'monitoring', label: 'Sorveglianza', icon: 'monitoring'},
    {key: 'disks', label: 'Dischi', icon: 'hard_drive', count: 3},
    {key: 'network', label: 'Rete', icon: 'lan'},
    {key: 'operations', label: 'Operazioni', icon: 'history', count: 12},
    {key: 'access', label: 'Autorizzazioni', icon: 'shield_person'},
    {key: 'console', label: 'Console di serie', icon: 'terminal'},
  ]);
  let stored = null;
  tabs.addEventListener('sf-tabs-settings-change', ({detail}) => {
    stored = {order: detail.order, hidden: detail.hidden};
    tabs.setSettings(stored);
    log.textContent = `Salva: Ordine ${detail.order.join(', ')}; nascosta: ${detail.hidden.join(', ') || 'nessuna azione'}`;
  });
  tabs.addEventListener('sf-tabs-settings-reset', () => {
    stored = null;
    log.textContent = 'Ordine iniziale ripristinato';
  });
};
initializeConfigurableTabs();
