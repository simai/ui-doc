// La pagina annulla change, attende il salvataggio sul server simulato e conferma con setValue. Se il server rifiuta le notifiche push, l’interruttore mantiene il valore precedente.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const settings = document.querySelector('#settings-server');
  const save = (id) => new Promise((resolve) => setTimeout(() => resolve(id !== 'push'), 600));
  settings.addEventListener('sf-settings-change', async (event) => {
    event.preventDefault();
    const {id, value} = event.detail;
    docara.example.log('Guarda.…', `${id}: ${JSON.stringify(value)}`);
    if (await save(id)) {
      docara.example.log(`setValue("${id}", ${JSON.stringify(value)})`, settings.setValue(id, value));
    } else {
      docara.example.log('Il server non è riuscito', id);
    }
  });
};

initialize();
