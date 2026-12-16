// Um botão que não é sf-button-copy copia através do atributo route: data-sf-copy contém o texto, data-sf-copy-target nomeia o elemento a ser copiado. O feedback é o mesmo; o botão informa o que aconteceu com sf:copy-success {texto, método} ou sf:copy-error {código}.
if (!document.body.dataset.exampleReady) {
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf:copy-success', (event) => docara.example.log('sf:copy-success', event.detail));
  document.addEventListener('sf:copy-error', (event) => docara.example.log('sf:copy-error', event.detail));
}
