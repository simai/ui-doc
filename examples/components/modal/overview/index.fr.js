const startModalExample = (Modal) => {
  if (Modal.registry.has('modal-example')) return;

  const text = document.createElement('p');
  text.className = 'm-0';
  text.textContent = 'La nouvelle version sera accessible aux membres du projet.';

  const button = (label, look) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `sf-button ${look} sf-button--size-1`;
    node.dataset.sfModalClose = 'modal-example';
    node.innerHTML = `<span class="sf-button-text-container">${label}</span>`;
    return node;
  };

  // Les réponses apparaissent dans le pied de page : l’action principale en premier, en début de ligne,
  // « Annuler » reste discret à côté.
  new Modal({
    id: 'modal-example',
    param: {
      container: '#modal-example-box',
      title: 'Publier les modifications ?',
      size: 'question',
      contentNodes: [text],
      footerNodes: [
        button('Publier', 'sf-button--default sf-button--primary'),
        button('Annuler', 'sf-button--ghost sf-button--on-surface'),
      ],
    },
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalExample);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalExample), {once: true});
}
