// Die Sprachauswahl liefert beim Absenden den Sprachcode. Beim Zurücksetzen gilt wieder die ursprüngliche Auswahl.
const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const form = document.querySelector('#language-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // Der Beispielrahmen erlaubt keine native Formularübermittlung. Der Klick liest die Daten direkt aus.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `language=${new FormData(form).get('language')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'value restored to de'));
};

initialize();
