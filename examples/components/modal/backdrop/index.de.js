const startModalBackdrop = (Modal) => {
  const variants = {
    'default': ['Rechnung bezahlen № 418?', '<p class="m-0">Von der Karte wird abgebucht 12 400 €.</p>', {size: 'question'}],
    'focus': ['Einloggen', '<p class="m-0">Die Seite hinter dem Fenster ist dunkel und leicht geschmückt.</p>', {overlayPreset: 'focus'}],
    'none': ['Wie man die Steuernummer ausfüllt', '<p class="m-0">INN Organisationen — 10 Die Zahlen, IP — 12 Zahl.</p>', {overlay: false}],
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
