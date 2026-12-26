const startModalPositions = (Modal) => {
  const variants = {
    'center': ['¿Quieres eliminar el pedido n.º 418?', '<p class="m-0">El pedido y su historial se eliminarán de forma permanente.</p>', {position: 'center', size: 'question'}],
    'top': ['Mantenimiento programado', '<p class="m-0">El 16 de noviembre, de 02:00 a 04:00, no se podrá pagar con tarjeta.</p>', {position: 'top'}],
  };

  Object.entries(variants).forEach(([key, [title, html, options]]) => {
    const id = `modal-positions-${key}`;
    if (Modal.registry.has(id)) return;

    new Modal({
      id,
      param: {
        container: '#modal-example-box',
        title,
        html,
        ...options,
      },
    });
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalPositions);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalPositions), {once: true});
}
