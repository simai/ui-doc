const startModalBackdrop = (Modal) => {
  const variants = {
    'default': ['¿Quieres pagar la factura n.º 418?', '<p class="m-0">Se cargarán 12.400 RUB en la tarjeta.</p>', {size: 'question'}],
    'focus': ['Iniciar sesión', '<p class="m-0">La página detrás de la ventana se atenúa y se desenfoca ligeramente.</p>', {overlayPreset: 'focus'}],
    'none': ['Cómo introducir el número de identificación fiscal', '<p class="m-0">En Rusia, el INN de una empresa tiene 10 dígitos y el de un autónomo, 12.</p>', {overlay: false}],
  };

  Object.entries(variants).forEach(([key, [title, html, options]]) => {
    const id = `modal-backdrop-${key}`;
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
  window.SF.Loader.ready('Modal', startModalBackdrop);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalBackdrop), {once: true});
}
