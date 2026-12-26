(async () => {
  await customElements.whenDefined('sf-progress-run');
  const run = (state) => document.querySelector(`[data-state="${state}"]`);
  run('queued').steps = [
    {id: 'dump', title: 'Datenbank exportieren', state: 'waiting'},
    {id: 'pack', title: 'Dateien archivieren', state: 'waiting'},
    {id: 'send', title: 'In den Speicher übertragen', state: 'waiting'},
  ];
  run('partial').counters = [
    {id: 'added', label: 'Hinzugefügt', value: 9227},
    {id: 'updated', label: 'Aktualisiert', value: 2755},
    {id: 'errors', label: '{n} Fehler', value: 18, status: 'error'},
  ];
  run('partial').errors = [
    {where: 'Zeile 218', key: 'TV-55-QL', text: 'Preis fehlt'},
    {where: 'Zeile 1.042', key: 'HD-200', text: 'Doppelte Artikelnummer'},
  ];
  run('failed').steps = [
    {id: 'dns', title: 'Website-Adresse', state: 'done', duration: 1200},
    {id: 'files', title: 'Website-Dateien', state: 'failed', text: 'Nicht genug Speicherplatz'},
    {id: 'ssl', title: 'Zertifikat', state: 'skipped'},
  ];
  run('done').steps = [
    {id: 'dump', title: 'Datenbank exportieren', state: 'done', duration: 8200},
    {id: 'pack', title: 'Dateien archivieren', state: 'done', duration: 61000},
    {id: 'send', title: 'In den Speicher übertragen', state: 'done', duration: 12400},
  ];
})();
