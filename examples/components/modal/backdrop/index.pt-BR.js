const startModalBackdrop = (Modal) => {
  const variants = {
    'default': ['Pagar a fatura nº 418?', '<p class="m-0">Serão cobrados RUB 12.400 no cartão.</p>', {size: 'question'}],
    'focus': ['Acesso à conta', '<p class="m-0">A página atrás da janela fica escurecida e levemente desfocada.</p>', {overlayPreset: 'focus'}],
    'none': ['Como preencher o INN', '<p class="m-0">O INN russo tem 10 dígitos para empresas e 12 para empreendedores individuais.</p>', {overlay: false}],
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
