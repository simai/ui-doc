// Il contenitore è presente al caricamento e funge da regione live. Il lettore di schermo annuncia i messaggi aggiunti senza un ruolo su ciascuno. Il contenitore gestisce posizione, ordine e spaziatura. Ogni messaggio si rimuove alla chiusura o allo scadere del tempo.
const initializeToastContainer = () => {
  const trigger = document.getElementById('toast-container-trigger');
  const container = document.getElementById('toast-container-demo');
  if (!trigger || !container || trigger.dataset.exampleReady === 'true') return;
  trigger.dataset.exampleReady = 'true';

  trigger.addEventListener('click', () => {
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('heading', 'Bozza salvata');
    toast.setAttribute('duration', '5000');
    toast.setAttribute('close-label', 'Chiudi il messaggio');
    container.append(toast);
  });
};

initializeToastContainer();
