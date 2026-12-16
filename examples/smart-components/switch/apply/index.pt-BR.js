const list = document.querySelector('#switch-apply-list');
const state = document.querySelector('#switch-apply-state');
const offline = () => document.querySelector('sf-switch[name="offline"] input').checked;

// O servidor simulado salva a alteração após uma pausa ou a rejeita quando está offline.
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
      state.textContent = enabled ? 'Modo compacto salvo.' : 'Modo normal salvo.';
    } catch {
      // Se a alteração falhar, o interruptor e a lista voltam ao estado anterior.
      compact.setChecked(!enabled);
      apply(!enabled);
      state.textContent = 'Não foi possível salvar. A configuração anterior foi restaurada.';
    }
  });
};

initialize();
