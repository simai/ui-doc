customElements.whenDefined('sf-gallery').then(() => {
  SF.language.register('sf-gallery', 'de', {
    "heading": "Galerie",
    "open-picture": "Bild {n} von {total} öffnen",
    "open-picture-named": "Bild {n} von {total} öffnen: {alt}",
    "show-picture": "Bild {n} anzeigen",
    "show-picture-named": "Bild {n} anzeigen: {alt}",
    "pick-picture": "Bild {n} auswählen",
    "pick-picture-named": "Bild {n} auswählen: {alt}",
    "count": "{n} / {total}",
    "selection": "Auswahl",
    "selected-count": "{count} ausgewählt",
    "clear-selection": "Auswahl aufheben",
    "viewer-label": "Dateiansicht",
    "viewer-count": "{n} / {total}",
    "viewer-count-words": "{n} von {total}",
    "viewer-zoom-in": "Vergrößern",
    "viewer-zoom-out": "Verkleinern",
    "viewer-close": "Schließen",
    "viewer-previous": "Vorheriges Element",
    "viewer-next": "Nächstes Element",
    "viewer-download": "{name} herunterladen",
    "viewer-open-tab": "In neuem Tab öffnen",
    "viewer-document": "Dokument"
  });
});

const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const items = [
  {src: 'assets/place-01-16x9-label.svg', alt: 'Hügel und Sonne über dem Tal', caption: 'Lageplan'},
  {src: 'assets/place-02-16x9-label.svg', alt: 'Stadt am Fuß der Hügel', caption: 'Fassade'},
  {src: 'assets/place-03-16x9-label.svg', alt: 'See zwischen Hügeln', caption: 'Blick auf den See'},
];

const start = async () => {
  const SF = await sfReady();
  const state = document.querySelector('#gallery-viewer-state');
  document.querySelector('#gallery-viewer-files').addEventListener('click', async (event) => {
    const link = event.target.closest('a[data-index]');
    if (!link) return;
    event.preventDefault();
    // Das Galeriemodul enthält das Skript für die Dateiansicht. Laden Sie zuerst das Modul.
    await SF.Loader.ensure(['sf-gallery']);
    const viewer = SF.Gallery.view(items, {start: Number(link.dataset.index), opener: link});
    state.textContent = `Dateiansicht geöffnet: ${viewer.current} von ${viewer.total}`;
  });
};

start();
