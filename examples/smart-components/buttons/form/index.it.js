// Il pulsante di invio trasmette nome e valore con il modulo. onClick restituisce l’elemento. Durante il caricamento il pulsante mantiene la propria larghezza.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  const form = document.querySelector('#buttons-form');
  const exporter = document.querySelector('#buttons-form-export');
  if (!form || !exporter || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // Il frame non dispone di allow-forms. L’esempio intercetta la pressione del pulsante di invio e mostra i dati. In una pagina reale usa l’evento submit del modulo.
  form.addEventListener('click', (event) => {
    const submitter = event.target.closest('button[type="submit"]');
    if (!submitter) return;
    event.preventDefault();
    const data = new FormData(form, submitter);
    docara.example.log('submit', `intent=${data.get('intent')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'modulo svuotato'));
  exporter.onClick(() => {
    if (exporter.hasAttribute('loading')) return;
    docara.example.log('click', 'Esporta — loading');
    exporter.setAttribute('loading', '');
    setTimeout(() => {
      exporter.removeAttribute('loading');
      docara.example.log('completato', 'loading deselezionato');
    }, 1500);
  });
};

initialize();
