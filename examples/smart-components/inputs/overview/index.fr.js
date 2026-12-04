// À l’envoi du formulaire, la page marque chaque champ incorrect avec invalid et affiche son message. Une fois la valeur corrigée, quitter le champ efface l’erreur.
const MESSAGES = {
  name: 'Indiquez vos nom et prénom',
  email: 'Saisissez l’adresse complète, par exemple ivanov@company.ru',
};

const check = (field) => {
  const input = field.getInputElement();
  const valid = input ? input.checkValidity() : true;
  field.toggleAttribute('invalid', !valid);
  field.setAttribute('error-message', valid ? '' : (MESSAGES[field.getAttribute('name')] ?? 'Vérifiez la valeur'));
  return valid;
};

const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const form = document.querySelector('#inputs-signup');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  const fields = [...form.querySelectorAll('sf-input')];
  form.addEventListener('change', (event) => {
    const field = event.target.closest('sf-input');
    if (!field) return;
    docara.example.log('change', {name: field.getAttribute('name'), value: field.value});
    if (field.hasAttribute('invalid')) check(field);
  });
  // Le cadre de l’exemple ne permet pas toujours d’envoyer le formulaire. Le bouton vérifie les champs et inscrit dans le journal les données qui seraient envoyées.
  form.querySelector('[data-example-send]').addEventListener('click', () => {
    const valid = fields.map(check).every(Boolean);
    docara.example.log('FormData', valid ? Object.fromEntries(new FormData(form)) : {valid: false});
    if (!valid) fields.find((field) => field.hasAttribute('invalid'))?.focus();
  });
};

initialize();
