// Il modulo riceve nome e valore dell’opzione selezionata, esclude i gruppi disabilitati e ripristina il valore iniziale con reset.
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const form = document.querySelector('#button-group-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // Il frame non dispone di allow-forms. L’esempio intercetta la pressione del pulsante per mostrare i dati che il modulo invierebbe. In una pagina reale usa l’evento submit del modulo.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    const data = [...new FormData(form)].map(([key, value]) => `${key}=${value}`);
    docara.example.log('submit', data.join(', ') || 'vuoto');
  });
  form.addEventListener('reset', () => {
    // Il gruppo ripristina il valore nel proprio gestore di reset. Leggilo dopo il ripristino.
    setTimeout(() => {
      docara.example.log('reset', `period=${form.querySelector('[name="period"]').value}`);
    });
  });
};

initialize();
