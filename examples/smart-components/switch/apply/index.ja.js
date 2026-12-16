const list = document.querySelector('#switch-apply-list');
const state = document.querySelector('#switch-apply-state');
const offline = () => document.querySelector('sf-switch[name="offline"] input').checked;

// 仮のサーバー：一時停止後に保存するか、または「オフライン」時には拒否する。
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
      state.textContent = enabled ? 'コンパクトモードが保持されました。' : '通常モードが保存されました。';
    } catch {
      // 保存されていません：スイッチとリストは元の状態に戻ります。
      compact.setChecked(!enabled);
      apply(!enabled);
      state.textContent = '保存できませんでした：設定は元の状態に戻されました。';
    }
  });
};

initialize();
