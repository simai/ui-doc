const list = document.querySelector('#switch-apply-list');
const state = document.querySelector('#switch-apply-state');
const offline = () => document.querySelector('sf-switch[name="offline"] input').checked;

// Il server simulato salva dopo una breve attesa o rifiuta la richiesta in modalità offline.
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
      state.textContent = enabled ? 'Modalità compatta salvata.' : 'Modalità normale salvata.';
    } catch {
      // Salvataggio non riuscito: l’interruttore e l’elenco tornano allo stato precedente.
      compact.setChecked(!enabled);
      apply(!enabled);
      state.textContent = 'Salvataggio non riuscito. È stata ripristinata l’impostazione precedente.';
    }
  });
};

initialize();
