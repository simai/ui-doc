const list = document.querySelector('#switch-apply-list');
const state = document.querySelector('#switch-apply-state');
const offline = () => document.querySelector('sf-switch[name="offline"] input').checked;

// Le serveur simulé enregistre le réglage après un délai, sauf en mode hors connexion.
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
      state.textContent = enabled ? 'Mode compact enregistré.' : 'Mode standard enregistré.';
    } catch {
      // L’enregistrement a échoué : l’interrupteur et la liste reprennent leur état précédent.
      compact.setChecked(!enabled);
      apply(!enabled);
      state.textContent = 'Échec de l’enregistrement. Le réglage précédent a été rétabli..';
    }
  });
};

initialize();
