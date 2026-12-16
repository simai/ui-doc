// L’activation émet click. Un bouton à icône de type submit envoie son formulaire comme tout bouton d’envoi.
const initialize = async () => {
  await customElements.whenDefined('sf-button-icon');
  const form = document.querySelector('#icon-buttons-search');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  for (const button of document.querySelectorAll('sf-button-icon[data-action]')) {
    button.onClick(() => docara.example.log('click', button.getAttribute('aria-label')));
  }
  // Le cadre de démonstration fonctionne sans allow-forms. Le navigateur n’y émet donc pas submit. L’exemple intercepte l’activation du bouton et affiche les données que le formulaire enverrait. Sur une page ordinaire, écoutez directement submit.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `${form.getAttribute('action')}, q=${form.querySelector('sf-input').value}`);
  });
};

initialize();
