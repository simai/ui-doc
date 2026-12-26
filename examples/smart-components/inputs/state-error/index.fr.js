// La page affiche une erreur pour une adresse incorrecte. Après correction, quitter le champ déclenche une nouvelle vérification et retire invalid.
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const email = document.querySelector('sf-input[name="email"]');
  if (!email || email.dataset.exampleReady === 'true') return;
  email.dataset.exampleReady = 'true';
  email.addEventListener('change', () => {
    const valid = email.getInputElement().checkValidity();
    email.toggleAttribute('invalid', !valid);
    if (valid) email.removeAttribute('error-message');
    else email.setAttribute('error-message', 'Saisissez l’adresse complète, par exemple ivanov@example.com');
    docara.example.log('change', {value: email.value, invalid: !valid});
  });
};

initialize();
