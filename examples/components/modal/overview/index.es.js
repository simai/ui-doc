const startModalExample = (Modal) => {
  if (Modal.registry.has('modal-example')) return;

  const text = document.createElement('p');
  text.className = 'm-0';
  text.textContent = 'La nueva versión estará disponible para los miembros del proyecto.';

  const button = (label, look) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `sf-button ${look} sf-button--size-1`;
    node.dataset.sfModalClose = 'modal-example';
    node.innerHTML = `<span class="sf-button-text-container">${label}</span>`;
    return node;
  };

  // Las respuestas van en el pie. La principal aparece primero, al principio de la fila,
  // «Cancelar» con estilo discreto a su lado.
  new Modal({
    id: 'modal-example',
    param: {
      container: '#modal-example-box',
      title: '¿Publicar los cambios?',
      size: 'question',
      contentNodes: [text],
      footerNodes: [
        button('Publicar', 'sf-button--default sf-button--primary'),
        button('Cancelar', 'sf-button--ghost sf-button--on-surface'),
      ],
    },
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalExample);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalExample), {once: true});
}
