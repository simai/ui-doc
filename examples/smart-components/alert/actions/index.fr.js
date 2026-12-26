// Le message reste en place pendant que la page exécute l’action. Ici, la fermeture
// est conservée en mémoire. Sur un site, on pourrait enregistrer ce choix par utilisateur.
const dismissed = new Set();
const saveDismissed = (key) => dismissed.add(key);

const initialize = async () => {
  await customElements.whenDefined('sf-alert');
  const alert = document.querySelector('#alert-actions');
  const state = document.querySelector('#alert-actions-state');
  if (!alert || alert.dataset.exampleReady === 'true') return;
  alert.dataset.exampleReady = 'true';

  const openAddressForm = () => { state.textContent = 'L’application ouvrirait ici le formulaire d’adresse.'; };
  alert.onAction((action) => {
    if (action === 'edit-address') openAddressForm();
  });
  alert.onClose(() => {
    saveDismissed('delivery-warning');
    state.textContent = `Message fermé ; choix mémorisé: ${[...dismissed].join(', ')}`;
  });
};

initialize();
