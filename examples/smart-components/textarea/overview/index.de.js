// Die Seite prüft die Anfrage beim Absenden und entfernt die
// Meldung, sobald der Text korrigiert und das Feld verlassen wurde.
const MESSAGES = {
  subject: 'Schreiben Sie das Thema: Wir finden eine Behandlung',
  details: 'Erzählen Sie, was passiert ist, zumindest in 20 Symbole',
};

const check = (field) => {
  const native = field.querySelector('input, textarea');
  const valid = native ? native.checkValidity() : true;
  field.toggleAttribute('invalid', !valid);
  field.setAttribute('error-message', valid ? '' : MESSAGES[field.getAttribute('name')]);
  return valid;
};

const initialize = async () => {
  await Promise.all([customElements.whenDefined('sf-input'), customElements.whenDefined('sf-input-textarea')]);
  const form = document.querySelector('#textarea-support');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  const fields = [...form.querySelectorAll('sf-input, sf-input-textarea')];
  form.addEventListener('change', (event) => {
    const field = event.target.closest('sf-input, sf-input-textarea');
    if (!field) return;
    docara.example.log('change', {name: field.getAttribute('name'), length: field.value.length});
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
