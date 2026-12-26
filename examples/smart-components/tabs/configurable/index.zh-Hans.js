// 页面负责保存用户调整后的顺序，并在下次显示时还原。
const initializeConfigurableTabs = async () => {
  const tabs = document.querySelector('#tabs-configurable');
  const log = document.querySelector('#tabs-configurable-log');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-tabs');
  tabs.setItems([
    {key: 'overview', label: '概览', icon: 'dashboard', pinned: true},
    {key: 'monitoring', label: '监控', icon: 'monitoring'},
    {key: 'disks', label: '磁盘', icon: 'hard_drive', count: 3},
    {key: 'network', label: '网络', icon: 'lan'},
    {key: 'operations', label: '操作', icon: 'history', count: 12},
    {key: 'access', label: '访问权限', icon: 'shield_person'},
    {key: 'console', label: '串行控制台', icon: 'terminal'},
  ]);
  let stored = null;
  tabs.addEventListener('sf-tabs-settings-change', ({detail}) => {
    stored = {order: detail.order, hidden: detail.hidden};
    tabs.setSettings(stored);
    log.textContent = `已保存，顺序为 ${detail.order.join(', ')}；已隐藏：${detail.hidden.join(', ') || '无'}`;
  });
  tabs.addEventListener('sf-tabs-settings-reset', () => {
    stored = null;
    log.textContent = '已恢复默认顺序';
  });
};
initializeConfigurableTabs();
