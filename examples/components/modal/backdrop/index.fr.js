const startModalBackdrop = (Modal) => {
  const variants = {
    'default': ['Payer la facture nº 418 ?', '<p class="m-0">Votre carte sera débitée de 12 400 RUB.</p>', {size: 'question'}],
    'focus': ['Se connecter', '<p class="m-0">La page derrière la boîte de dialogue est assombrie et légèrement floutée.</p>', {overlayPreset: 'focus'}],
    'none': ['Comment saisir un numéro fiscal russe', '<p class="m-0">Un numéro fiscal russe comporte 10 chiffres pour une société et 12 pour un entrepreneur individuel.</p>', {overlay: false}],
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
