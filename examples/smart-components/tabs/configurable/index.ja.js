// ページはホストを務める：利用者の配置を保持し、それを返す。
const initializeConfigurableTabs = async () => {
  const tabs = document.querySelector('#tabs-configurable');
  const log = document.querySelector('#tabs-configurable-log');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-tabs');
  tabs.setItems([
    {key: 'overview', label: '概要', icon: 'dashboard', pinned: true},
    {key: 'monitoring', label: '監視', icon: 'monitoring'},
    {key: 'disks', label: 'ディスク', icon: 'hard_drive', count: 3},
    {key: 'network', label: 'ネットワーク', icon: 'lan'},
    {key: 'operations', label: '操作', icon: 'history', count: 12},
    {key: 'access', label: 'アクセス権', icon: 'shield_person'},
    {key: 'console', label: 'シリーズコンソール', icon: 'terminal'},
  ]);
  let stored = null;
  tabs.addEventListener('sf-tabs-settings-change', ({detail}) => {
    stored = {order: detail.order, hidden: detail.hidden};
    tabs.setSettings(stored);
    log.textContent = `保存済み: 順序 ${detail.order.join(', ')}; 非表示: ${detail.hidden.join(', ') || '何もない'}`;
  });
  tabs.addEventListener('sf-tabs-settings-reset', () => {
    stored = null;
    log.textContent = '元の状態に戻します';
  });
};
initializeConfigurableTabs();
