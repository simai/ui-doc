// Die vorhandenen Schaltflächen kopieren per Attribut und melden das Ergebnis als Ereignis.
if (!document.body.dataset.exampleReady) {
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf:copy-success', (event) => docara.example.log('sf:copy-success', event.detail));
  document.addEventListener('sf:copy-error', (event) => docara.example.log('sf:copy-error', event.detail));
}
