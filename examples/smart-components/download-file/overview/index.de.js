// Vorhandene Dateien werden direkt heruntergeladen. Den Kontenabgleich erzeugt die Anwendung nach der Anforderung.
const initialize = async () => {
  await customElements.whenDefined('sf-file-download');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const act = document.querySelector('#download-file-act');
  document.addEventListener('sf-file-download-download', (event) => {
    docara.example.log('sf-file-download-download', event.detail);
    if (event.target.closest('sf-file-download') !== act || act.getAttribute('href')) return;
    event.preventDefault();
    act.setAttribute('state', 'preparing');
    setTimeout(() => {
      const text = 'Datum;Beleg;Betrag in EUR\n01.11.2026;Rechnung 1042;4400,00\n05.11.2026;Zahlung;4400,00\n';
      const file = new Blob([text], {type: 'text/csv;charset=utf-8'});
      act.setAttribute('file-size', `${file.size} B`);
      act.setAttribute('href', URL.createObjectURL(file));
      act.setAttribute('state', 'ready');
    }, 1200);
  });
};

initialize();
