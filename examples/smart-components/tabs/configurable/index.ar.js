// الصفحة تلعب المضيف: يحتفظ بترتيب الشخص ويعيده.
const initializeConfigurableTabs = async () => {
  const tabs = document.querySelector('#tabs-configurable');
  const log = document.querySelector('#tabs-configurable-log');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-tabs');
  tabs.setItems([
    {key: 'overview', label: 'نظرة عامة', icon: 'dashboard', pinned: true},
    {key: 'monitoring', label: 'الرصد', icon: 'monitoring'},
    {key: 'disks', label: 'الأقراص والأقراص', icon: 'hard_drive', count: 3},
    {key: 'network', label: 'شبكة', icon: 'lan'},
    {key: 'operations', label: 'العمليات', icon: 'history', count: 12},
    {key: 'access', label: 'أذونات الوصول', icon: 'shield_person'},
    {key: 'console', label: 'وحدة التحكم التسلسلية', icon: 'terminal'},
  ]);
  let stored = null;
  tabs.addEventListener('sf-tabs-settings-change', ({detail}) => {
    stored = {order: detail.order, hidden: detail.hidden};
    tabs.setSettings(stored);
    log.textContent = `حفظ: النظام ${detail.order.join(', ')}; مخفي: ${detail.hidden.join(', ') || 'بلا'}`;
  });
  tabs.addEventListener('sf-tabs-settings-reset', () => {
    stored = null;
    log.textContent = 'النظام الأصلي استعادة';
  });
};
initializeConfigurableTabs();
