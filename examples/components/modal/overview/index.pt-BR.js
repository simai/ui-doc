const startModalExample = (Modal) => {
  if (Modal.registry.has('modal-example')) return;

  const text = document.createElement('p');
  text.className = 'm-0';
  text.textContent = 'A nova versão ficará disponível para os participantes do projeto.';

  const button = (label, look) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `sf-button ${look} sf-button--size-1`;
    node.dataset.sfModalClose = 'modal-example';
    node.innerHTML = `<span class="sf-button-text-container">${label}</span>`;
    return node;
  };

  // As ações ficam no rodapé, com a ação principal no início da linha.
  // A ação “Cancelar” fica ao lado, com menos destaque.
  new Modal({
    id: 'modal-example',
    param: {
      container: '#modal-example-box',
      title: 'Publicar alterações?',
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
