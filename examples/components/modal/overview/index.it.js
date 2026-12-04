const startModalExample = (Modal) => {
  if (Modal.registry.has('modal-example')) return;

  const text = document.createElement('p');
  text.className = 'm-0';
  text.textContent = 'La nuova versione sarà disponibile per i membri del progetto.';

  const button = (label, look) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `sf-button ${look} sf-button--size-1`;
    node.dataset.sfModalClose = 'modal-example';
    node.innerHTML = `<span class="sf-button-text-container">${label}</span>`;
    return node;
  };

  // Le azioni vanno nel piè di pagina. Inserisci prima l’azione principale e affiancale il pulsante discreto «Annulla».
  new Modal({
    id: 'modal-example',
    param: {
      container: '#modal-example-box',
      title: 'Pubblica le modifiche?',
      size: 'question',
      contentNodes: [text],
      footerNodes: [
        button('Pubblica', 'sf-button--default sf-button--primary'),
        button('Annulla', 'sf-button--ghost sf-button--on-surface'),
      ],
    },
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalExample);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalExample), {once: true});
}
