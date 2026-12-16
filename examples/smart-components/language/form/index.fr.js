// Le sélecteur est un champ de formulaire. L’envoi transmet le code sous son nom.
// La réinitialisation rétablit la valeur initiale. Cet exemple reste sur place
// et affiche les valeurs que le formulaire enverrait.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const form = document.querySelector('#language-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // Le cadre isolé n’autorise pas allow-forms. Le navigateur n’y émet donc pas submit.
  // L’exemple intercepte le clic sur le bouton et affiche les données qui seraient envoyées.
  // Dans une page ordinaire, utilisez directement l’événement submit.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `language=${new FormData(form).get('language')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'valeur rétablie de'));
};

initialize();
