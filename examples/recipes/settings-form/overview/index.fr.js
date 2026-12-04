// Les sections de paramètres sont des cartes. Les actions se trouvent sous la dernière. L’enregistrement vérifie le champ obligatoire : un nom vide conserve le formulaire et y place le focus ; un nom valide déclenche une notification de réussite. « Annuler » rétablit les valeurs initiales.
const initialize = async () => {
  await Promise.all(['sf-input', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  const toasts = document.querySelector('#settings-toasts');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';

  name.addEventListener('input', () => {
    if (String(name.value ?? '').trim()) name.removeAttribute('invalid');
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) {
      name.setAttribute('invalid', '');
      name.focus();
      docara.example.log('invalid', {field: 'name'});
      return;
    }
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', 'Les paramètres ont été sauvegardés.');
    toast.setAttribute('duration', '5000');
    toasts.append(toast);
    docara.example.log('submit', Object.fromEntries(new FormData(form)));
  });
  form.addEventListener('reset', () => {
    name.removeAttribute('invalid');
    docara.example.log('reset', {});
  });
};

initialize();
