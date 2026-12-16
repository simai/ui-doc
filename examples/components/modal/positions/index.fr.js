const startModalPositions = (Modal) => {
  const variants = {
    'center': ['Supprimer la commande nº 418 ?', '<p class="m-0">La commande et son historique seront définitivement supprimés.</p>', {position: 'center', size: 'question'}],
    'top': ['Maintenance planifiée', '<p class="m-0">Les paiements par carte seront indisponibles le 16 novembre de 2 h à 4 h.</p>', {position: 'top'}],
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
