customElements.whenDefined('sf-list-description').then(() => {
  SF.language.register('sf-list-description', 'de', {
    "empty-text": "Nicht angegeben",
    "copy": "Kopieren: {label}",
    "action": "{action}: {label}",
    "help": "Weitere Informationen: {label}",
    "status-success": "Erfolg",
    "status-warning": "Warnung",
    "status-error": "Fehler",
    "status-info": "Information"
  });
});

// Ein Link im Wert löst zuerst sf-list-description-navigate aus. Bei einem Router
// fängt die Seite die Navigation ab. Hier erscheint die Anfrage im Protokoll.
const initialize = async () => {
  await customElements.whenDefined('sf-list-description');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.querySelector('sf-list-description').addEventListener('sf-list-description-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-description-navigate', event.detail);
  });
};

initialize();
