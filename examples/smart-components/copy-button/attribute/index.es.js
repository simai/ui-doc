// Otros botones también pueden copiar mediante atributos. data-sf-copy contiene el texto; data-sf-copy-target identifica el elemento que se copiará.
// El resultado se comunica mediante sf:copy-success {text, method} o sf:copy-error {code}.
if (!document.body.dataset.exampleReady) {
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf:copy-success', (event) => docara.example.log('sf:copy-success', event.detail));
  document.addEventListener('sf:copy-error', (event) => docara.example.log('sf:copy-error', event.detail));
}
