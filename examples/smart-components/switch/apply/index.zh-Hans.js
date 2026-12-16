const list = document.querySelector('#switch-apply-list');
const state = document.querySelector('#switch-apply-state');
const offline = () => document.querySelector('sf-switch[name="offline"] input').checked;

// 模拟服务器稍后保存数据；处于“离线”状态时会拒绝保存。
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
      state.textContent = enabled ? '已保存紧凑模式。' : '已保存标准模式。';
    } catch {
      // 保存失败，恢复开关和列表的原始状态。
      compact.setChecked(!enabled);
      apply(!enabled);
      state.textContent = '保存失败，已恢复原设置。';
    }
  });
};

initialize();
