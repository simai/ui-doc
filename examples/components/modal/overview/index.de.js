const startModalExample = (Modal) => {
  if (Modal.registry.has('modal-example')) return;

  const text = document.createElement('p');
  text.className = 'm-0';
  text.textContent = 'Die neue Version wird für die Projektteilnehmer verfügbar sein.';

  const button = (label, look) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `sf-button ${look} sf-button--size-1`;
    node.dataset.sfModalClose = 'modal-example';
    node.innerHTML = `<span class="sf-button-text-container">${label}</span>`;
    return node;
  };

  // Die Schaltflächen stehen in der Fußzeile. Die Hauptaktion steht zuerst, am Zeilenanfang.
  // „Abbrechen“ quiet beside it.
  new Modal({
    id: 'modal-example',
    param: {
      container: '#modal-example-box',
      title: 'Änderungen veröffentlichen?',
      size: 'question',
      contentNodes: [text],
      footerNodes: [
        button('Veröffentlichen', 'sf-button--default sf-button--primary'),
        button('Abbrechen', 'sf-button--ghost sf-button--on-surface'),
      ],
    },
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalExample);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalExample), {once: true});
}
