const startModalSize = (Modal) => {
  const variants = {
    'question': ['Elimina cartella «Verbali»?', '<p class="m-0">Finestra di conferma — 28rem.</p>', {size: 'question'}],
    'form': ['Rinomina cartella', '<p class="m-0">Finestra predefinita: modulo, 36rem: attività breve, con un massimo di cinque o sette campi.</p>', {}],
    'wide': ['Confronto tra piani', '<p class="m-0">Finestra larga — 48rem: lettura, tabella, confronto.</p>', {size: 'wide'}],
    'full': ['Contratto_2026.pdf', '<p class="m-0">Documento aperto a schermo intero.</p>', {size: 'full'}],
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
