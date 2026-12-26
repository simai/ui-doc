// Le formulaire envoie une entrée par valeur sélectionnée, comme pour les boutons radio et les cases natifs. Sans sélection, aucune entrée n’est envoyée ; required impose un choix avant l’envoi.
const initialize = async () => {
  await customElements.whenDefined('sf-input-choice');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const form = document.querySelector('#choice-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    docara.example.log('submit', {delivery: data.getAll('delivery'), targets: data.getAll('targets')});
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'les valeurs initiales des attributs ont été rétablies value'));
};

initialize();
