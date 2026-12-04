// Die Seite prüft das Formular beim Absenden. Ein fehlerhaftes
// Feld erhält invalid und eine Meldung. Nach der Korrektur
// und beim Verlassen des Felds entfernt die Seite den Fehler.
const MESSAGES = {
  name: 'Schreiben Sie Ihren Namen und den Namen',
  email: 'Geben Sie eine ganze Adresse ein, zum Beispiel ivanov@company.ru',
};

const check = (field) => {
  const input = field.getInputElement();
  const valid = input ? input.checkValidity() : true;
  field.toggleAttribute('invalid', !valid);
  field.setAttribute('error-message', valid ? '' : (MESSAGES[field.getAttribute('name')] ?? 'Überprüfen Sie den Wert'));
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
  // Das Beispiel-Frame kann kein Formular absenden. Die Schaltfläche prüft die
  // Felder und protokolliert die Daten, die das Formular senden würde.
  form.querySelector('[data-example-send]').addEventListener('click', () => {
    const valid = fields.map(check).every(Boolean);
    docara.example.log('FormData', valid ? Object.fromEntries(new FormData(form)) : {valid: false});
    if (!valid) fields.find((field) => field.hasAttribute('invalid'))?.focus();
  });
};

initialize();
