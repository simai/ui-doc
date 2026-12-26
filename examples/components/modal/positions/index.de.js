const startModalPositions = (Modal) => {
  const variants = {
    'center': ['Bestellung löschen № 418?', '<p class="m-0">Die Bestellung und seine Geschichte werden ohne Wiederherstellung gelöscht.</p>', {position: 'center', size: 'question'}],
    'top': ['Vorplanung der Arbeiten', '<p class="m-0">16 im November 02:00 bis 04:00 Zahlung mit der Karte nicht verfügbar.</p>', {position: 'top'}],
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
