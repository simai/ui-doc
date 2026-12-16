// La page gère l’erreur. « Enregistrer » sans statut l’affiche à nouveau
// et la sélection d’un statut l’efface. La validation intervient dès le clic,
// comme dans le gestionnaire d’envoi d’un formulaire.
const initialize = async () => {
  await customElements.whenDefined('sf-dropdown');
  const status = document.querySelector('sf-dropdown[name="status"]');
  // sf-button transmet data-* au bouton interne. L’attribut peut être lu sur l’un ou l’autre.
  const save = document.querySelector('[data-save]');
  if (!status || !save || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';
  save.addEventListener('click', () => {
    const empty = !status.value;
    status.setError({message: empty ? 'Choisissez le statut de la demande' : ''});
    docara.example.log('save', {value: status.value, invalid: empty});
  });
  status.addEventListener('change', () => {
    if (status.value) status.setError({message: ''});
    docara.example.log('change', {value: status.value});
  });
};

initialize();
