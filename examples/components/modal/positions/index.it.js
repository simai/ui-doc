const startModalPositions = (Modal) => {
  const variants = {
    'center': ['Elimina ordine n. 418?', '<p class="m-0">L’ordine e la sua cronologia verranno eliminati definitivamente.</p>', {position: 'center', size: 'question'}],
    'top': ['Manutenzione programmata', '<p class="m-0">16 novembre dalle 02:00 fino a 04:00 il pagamento con carta non sarà disponibile.</p>', {position: 'top'}],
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
