(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelector('#phone-job').steps = [
    {id: 'read', title: 'Einlesen der Datei', state: 'done', duration: 8200},
    {id: 'write', title: 'Speichern der Artikel', state: 'running'},
    {id: 'images', title: 'Bilder', state: 'waiting'},
  ];
})();
