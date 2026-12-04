// Der Container ist von Anfang an als Live-Region vorhanden. Neue Meldungen werden
// vorgelesen und brauchen keine eigene Rolle. Der Container bestimmt Position,
// Reihenfolge und Abstand. Eine Meldung entfernt sich beim Schließen oder nach Ablauf der Zeit.
const initializeToastContainer = () => {
  const trigger = document.getElementById('toast-container-trigger');
  const container = document.getElementById('toast-container-demo');
  if (!trigger || !container || trigger.dataset.exampleReady === 'true') return;
  trigger.dataset.exampleReady = 'true';

  trigger.addEventListener('click', () => {
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('heading', 'Entwurf gespeichert');
    toast.setAttribute('duration', '5000');
    toast.setAttribute('close-label', 'Meldung schließen');
    container.append(toast);
  });
};

initializeToastContainer();
