// Der Host liefert die Dateimarker nach der Auswahl: abgeschlossen, läuft oder abgelehnt.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-composer');
  const composer = document.querySelector('#chat-composer-files');
  if (!composer || composer.dataset.exampleReady === 'true') return;
  composer.dataset.exampleReady = 'true';
  composer.files = [
    {id: 'att_1', localId: 'f1', name: 'Vertrag.pdf', bytes: 48213, progress: null, error: ''},
    {localId: 'f2', name: 'Richtlinie.docx', bytes: 1572864, progress: 0.4, error: ''},
    {localId: 'f3', name: 'Scan.pdf', bytes: 2048, progress: null, error: 'Keine gültige Dokumentdatei'},
  ];
};

initialize();
