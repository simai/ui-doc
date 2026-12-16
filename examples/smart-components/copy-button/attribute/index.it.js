// Anche un pulsante diverso da sf-button-copy può copiare tramite un attributo:
// data-sf-copy contiene il testo e data-sf-copy-target identifica l’elemento da copiare.
// Il pulsante comunica l’esito negli stessi modi, con sf:copy-success
// {text, method} oppure sf:copy-error {code}.
if (!document.body.dataset.exampleReady) {
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf:copy-success', (event) => docara.example.log('sf:copy-success', event.detail));
  document.addEventListener('sf:copy-error', (event) => docara.example.log('sf:copy-error', event.detail));
}
