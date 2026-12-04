// Die Seite bricht die Änderung zunächst ab. Nach der simulierten Serverantwort schreibt sie den genehmigten Wert mit setValue. Push-Benachrichtigungen werden abgelehnt.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const settings = document.querySelector('#settings-server');
  const save = (id) => new Promise((resolve) => setTimeout(() => resolve(id !== 'push'), 600));
  settings.addEventListener('sf-settings-change', async (event) => {
    event.preventDefault();
    const {id, value} = event.detail;
    docara.example.log('Wird gespeichert …', `${id}: ${JSON.stringify(value)}`);
    if (await save(id)) {
      docara.example.log(`setValue("${id}", ${JSON.stringify(value)})`, settings.setValue(id, value));
    } else {
      docara.example.log('Der Server hat die Anfrage abgelehnt', id);
    }
  });
};

initialize();
