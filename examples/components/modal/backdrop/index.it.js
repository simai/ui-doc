const startModalBackdrop = (Modal) => {
  const variants = {
    'default': ['Paga la fattura n. 418?', '<p class="m-0">Sulla carta verranno addebitati 12.400 RUB.</p>', {size: 'question'}],
    'focus': ['Accedi all’area personale', '<p class="m-0">La pagina dietro la finestra è oscurata e leggermente sfocata.</p>', {overlayPreset: 'focus'}],
    'none': ['Come compilare il codice fiscale russo (INN)', '<p class="m-0">Il codice INN di un’organizzazione è composto da — 10 cifre, quello di una ditta individuale da — 12 cifre.</p>', {overlay: false}],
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
