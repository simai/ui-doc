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

const initialize = async () => {
  await customElements.whenDefined('sf-gallery');
  const gallery = document.querySelector('#gallery-counter');
  const counter = document.querySelector('#gallery-counter-value');
  if (!gallery || gallery.dataset.exampleReady === 'true') return;
  gallery.dataset.exampleReady = 'true';

  // Der Zähler zeigt die Position und die Gesamtzahl der Bilder aus dem Ereignis change.
  gallery.addEventListener('change', (event) => {
    counter.textContent = `${event.detail.current} von ${event.detail.total}`;
  });
  document.querySelector('#gallery-counter-open').addEventListener('click', () => gallery.open(3));
};

initialize();
