const startModalSize = (Modal) => {
  const variants = {
    'question': ['Entfernen der Ordnung „Akte““?', '<p class="m-0">Fenster der Frage — 28rem.</p>', {size: 'question'}],
    'form': ['Ordner umbenennen', '<p class="m-0">Fenster im Vorfeld - Form, 36rem: Kurzarbeit, bis zu fünf oder sieben Felder.</p>', {}],
    'wide': ['Tarif-Vergleich', '<p class="m-0">Breites Fenster — 48rem: Lesen, Tabelle und Vergleich.</p>', {size: 'wide'}],
    'full': ['Vertrag_2026.pdf', '<p class="m-0">Das Dokument ist auf dem gesamten Bildschirm geöffnet.</p>', {size: 'full'}],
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
