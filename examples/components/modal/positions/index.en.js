const startModalPositions = (Modal) => {
  const variants = {
    'center': ['Delete order #418?', '<p class="m-0">This permanently deletes the order and its history.</p>', {position: 'center', size: 'question'}],
    'top': ['Scheduled maintenance', '<p class="m-0">Card payments will be unavailable on November 16 from 2:00 to 4:00 a.m.</p>', {position: 'top'}],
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
