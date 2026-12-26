// Il selettore partecipa al modulo: l’invio associa il codice della lingua a name e il ripristino recupera il valore iniziale.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const form = document.querySelector('#language-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // Il riquadro isolato non dispone di allow-forms. L’esempio intercetta la pressione del pulsante e legge i dati senza inviare il modulo.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `language=${new FormData(form).get('language')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'di nuovo il valore de'));
};

initialize();
