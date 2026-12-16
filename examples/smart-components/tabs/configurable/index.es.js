// La página toca al anfitrión: mantiene el arreglo de la persona y lo devuelve.
const initializeConfigurableTabs = async () => {
  const tabs = document.querySelector('#tabs-configurable');
  const log = document.querySelector('#tabs-configurable-log');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-tabs');
  tabs.setItems([
    {key: 'overview', label: 'Resumen', icon: 'dashboard', pinned: true},
    {key: 'monitoring', label: 'Monitoreo', icon: 'monitoring'},
    {key: 'disks', label: 'Discos', icon: 'hard_drive', count: 3},
    {key: 'network', label: 'Red', icon: 'lan'},
    {key: 'operations', label: 'Operaciones', icon: 'history', count: 12},
    {key: 'access', label: 'Permisos de acceso', icon: 'shield_person'},
    {key: 'console', label: 'Consola de serie', icon: 'terminal'},
  ]);
  let stored = null;
  tabs.addEventListener('sf-tabs-settings-change', ({detail}) => {
    stored = {order: detail.order, hidden: detail.hidden};
    tabs.setSettings(stored);
    log.textContent = `Guardado: orden ${detail.order.join(', ')}; Oculto: ${detail.hidden.join(', ') || 'nada'}`;
  });
  tabs.addEventListener('sf-tabs-settings-reset', () => {
    stored = null;
    log.textContent = 'Orden restaurado al original';
  });
};
initializeConfigurableTabs();
