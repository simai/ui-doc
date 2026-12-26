// 페이지가 호스트 역할을 하며 사용자가 정한 배치를 저장하고 다시 제공합니다.
const initializeConfigurableTabs = async () => {
  const tabs = document.querySelector('#tabs-configurable');
  const log = document.querySelector('#tabs-configurable-log');
  if (!tabs || tabs.dataset.exampleReady === 'true') return;
  tabs.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-tabs');
  tabs.setItems([
    {key: 'overview', label: '개요', icon: 'dashboard', pinned: true},
    {key: 'monitoring', label: '모니터링', icon: 'monitoring'},
    {key: 'disks', label: '디스크', icon: 'hard_drive', count: 3},
    {key: 'network', label: '네트워크', icon: 'lan'},
    {key: 'operations', label: '운영', icon: 'history', count: 12},
    {key: 'access', label: '접근 권한', icon: 'shield_person'},
    {key: 'console', label: '시리즈 콘솔', icon: 'terminal'},
  ]);
  let stored = null;
  tabs.addEventListener('sf-tabs-settings-change', ({detail}) => {
    stored = {order: detail.order, hidden: detail.hidden};
    tabs.setSettings(stored);
    log.textContent = `보존: 질서 ${detail.order.join(', ')}; 숨겨진: ${detail.hidden.join(', ') || '없음'}`;
  });
  tabs.addEventListener('sf-tabs-settings-reset', () => {
    stored = null;
    log.textContent = '초기 상태로 복원되었습니다.';
  });
};
initializeConfigurableTabs();
