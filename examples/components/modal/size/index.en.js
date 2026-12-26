const startModalSize = (Modal) => {
  const variants = {
    'question': ['Delete the “Records” folder?', '<p class="m-0">Confirmation dialog: 28rem.</p>', {size: 'question'}],
    'form': ['Rename folder', '<p class="m-0">Default form dialog (36rem) for a short task with five to seven fields.</p>', {}],
    'wide': ['Compare plans', '<p class="m-0">Wide dialog (48rem) for reading, tables, or comparisons.</p>', {size: 'wide'}],
    'full': ['Contract_2026.pdf', '<p class="m-0">The document is open in full screen.</p>', {size: 'full'}],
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
