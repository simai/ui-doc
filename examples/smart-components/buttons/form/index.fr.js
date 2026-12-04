// Un bouton d’envoi transmet son nom et sa valeur avec le formulaire. onClick renvoie l’élément et loading conserve la largeur du bouton pendant l’opération.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  const form = document.querySelector('#buttons-form');
  const exporter = document.querySelector('#buttons-form-export');
  if (!form || !exporter || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // Le cadre de démonstration fonctionne sans allow-forms. Le navigateur n’y émet donc pas submit. L’exemple intercepte l’activation du bouton et affiche les données que le formulaire enverrait. Sur une page ordinaire, écoutez directement submit.
  form.addEventListener('click', (event) => {
    const submitter = event.target.closest('button[type="submit"]');
    if (!submitter) return;
    event.preventDefault();
    const data = new FormData(form, submitter);
    docara.example.log('submit', `intent=${data.get('intent')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'formulaire effacé'));
  exporter.onClick(() => {
    if (exporter.hasAttribute('loading')) return;
    docara.example.log('click', 'Export en cours');
    exporter.setAttribute('loading', '');
    setTimeout(() => {
      exporter.removeAttribute('loading');
      docara.example.log('terminé', 'L’export est terminé');
    }, 1500);
  });
};

initialize();
