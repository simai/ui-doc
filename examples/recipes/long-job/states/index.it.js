(async () => {
  await customElements.whenDefined('sf-progress-run');
  const run = (state) => document.querySelector(`[data-state="${state}"]`);
  run('queued').steps = [
    {id: 'dump', title: 'Esporta database', state: 'waiting'},
    {id: 'pack', title: 'File di pacchetto', state: 'waiting'},
    {id: 'send', title: 'Inviare allo storage', state: 'waiting'},
  ];
  run('partial').counters = [
    {id: 'added', label: 'Aggiunto', value: 9227},
    {id: 'updated', label: 'Aggiornato', value: 2755},
    {id: 'errors', label: '{n} errore|{n} errori|{n} errori', value: 18, status: 'error'},
  ];
  run('partial').errors = [
    {where: 'riga 218', key: 'TV-55-QL', text: 'Prezzo mancante'},
    {where: 'riga 1.042', key: 'HD-200', text: 'SKU duplicato'},
  ];
  run('failed').steps = [
    {id: 'dns', title: 'URL del sito', state: 'done', duration: 1200},
    {id: 'files', title: 'File del sito', state: 'failed', text: 'Non abbastanza spazio su disco'},
    {id: 'ssl', title: 'Certificato', state: 'skipped'},
  ];
  run('done').steps = [
    {id: 'dump', title: 'Esporta database', state: 'done', duration: 8200},
    {id: 'pack', title: 'File di pacchetto', state: 'done', duration: 61000},
    {id: 'send', title: 'Inviare allo storage', state: 'done', duration: 12400},
  ];
})();
