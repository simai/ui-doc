// Un bouton autre que sf-button-copy peut copier via les attributs. data-sf-copy contient le texte et data-sf-copy-target désigne l’élément à copier. Le retour est le même : sf:copy-success avec {text, method} ou sf:copy-error avec {code}.
if (!document.body.dataset.exampleReady) {
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf:copy-success', (event) => docara.example.log('sf:copy-success', event.detail));
  document.addEventListener('sf:copy-error', (event) => docara.example.log('sf:copy-error', event.detail));
}
