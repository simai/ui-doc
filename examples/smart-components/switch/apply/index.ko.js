const list = document.querySelector('#switch-apply-list');
const state = document.querySelector('#switch-apply-state');
const offline = () => document.querySelector('sf-switch[name="offline"] input').checked;

// 모의 서버는 잠시 뒤 저장하고 오프라인에서는 거부합니다.
const saveSetting = (name, enabled) => new Promise((resolve, reject) => {
  setTimeout(() => (offline() ? reject(new Error('offline')) : resolve({name, enabled})), 400);
});
const apply = (enabled) => list.classList.replace(enabled ? 'gap-2' : 'gap-1/3', enabled ? 'gap-1/3' : 'gap-2');

const initialize = async () => {
  await customElements.whenDefined('sf-switch');
  const compact = document.querySelector('sf-switch[name="compact"]');
  compact.addEventListener('change', async (event) => {
    const enabled = event.target.checked;
    apply(enabled);
    try {
      await saveSetting('compact', enabled);
      state.textContent = enabled ? '조밀한 모드를 저장했습니다.' : '일반 모드를 저장했습니다.';
    } catch {
      // 저장에 실패하면 스위치와 목록을 원래 값으로 되돌립니다.
      compact.setChecked(!enabled);
      apply(!enabled);
      state.textContent = '저장에 실패해 설정을 되돌렸습니다.';
    }
  });
};

initialize();
