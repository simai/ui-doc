// Le formulaire reçoit la paire name=value de l’option choisie, omet les groupes désactivés et rétablit la valeur initiale après reset.
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const form = document.querySelector('#button-group-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // Le cadre de démonstration fonctionne sans allow-forms. Le navigateur n’y émet donc pas submit. L’exemple intercepte l’activation du bouton et affiche les données que le formulaire enverrait. Sur une page ordinaire, écoutez directement submit.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    const data = [...new FormData(form)].map(([key, value]) => `${key}=${value}`);
    docara.example.log('submit', data.join(', ') || 'vide');
  });
  form.addEventListener('reset', () => {
    // Le gestionnaire reset du groupe rétablit la valeur : lisez-la après son exécution.
    setTimeout(() => {
      docara.example.log('reset', `period=${form.querySelector('[name="period"]').value}`);
    });
  });
};

initialize();
