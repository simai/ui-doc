// Ogni sezione ha una scheda. Sotto l’ultima si trovano i comandi. «Salva» controlla il campo
// obbligatorio: se è vuoto, mantiene il modulo e lo focalizza. Altrimenti mostra una notifica in un
// angolo. «Annulla» ripristina i valori iniziali.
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
    toast.setAttribute('title', 'Impostazioni salvate');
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
