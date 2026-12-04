const startModalBackdrop = (Modal) => {
  const variants = {
    'default': ['Pay invoice #418?', '<p class="m-0">Your card will be charged RUB 12,400.</p>', {size: 'question'}],
    'focus': ['Sign in', '<p class="m-0">The page behind the dialog is dimmed and slightly blurred.</p>', {overlayPreset: 'focus'}],
    'none': ['How to enter a Russian tax ID', '<p class="m-0">A Russian tax ID has 10 digits for a company or 12 for a sole proprietor.</p>', {overlay: false}],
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
