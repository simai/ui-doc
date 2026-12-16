const startModalSize = (Modal) => {
  const variants = {
    'question': ['¿Quieres eliminar la carpeta «Actas»?', '<p class="m-0">La ventana de confirmación mide 28rem.</p>', {size: 'question'}],
    'form': ['Cambiar el nombre de la carpeta', '<p class="m-0">La ventana de formulario predeterminada mide 36rem. Úsala para tareas breves con entre cinco y siete campos como máximo.</p>', {}],
    'wide': ['Comparación de planes', '<p class="m-0">La ventana ancha mide 48rem y sirve para leer, comparar o consultar tablas.</p>', {size: 'wide'}],
    'full': ['Contrato_2026.pdf', '<p class="m-0">El documento está abierto a pantalla completa.</p>', {size: 'full'}],
  };

  Object.entries(variants).forEach(([key, [title, html, options]]) => {
    const id = `modal-size-${key}`;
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
  window.SF.Loader.ready('Modal', startModalSize);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalSize), {once: true});
}
