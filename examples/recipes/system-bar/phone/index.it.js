(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const admin = document.querySelector('#phone-admin');
  const site = document.querySelector('#phone-site');
  admin.items = [
    {id: 'disk', level: 'error', text: 'Il disco è pieno al 98%. I siti non saranno presto in grado di salvare file o modifiche al database.', source: 'Server', action: {label: 'Libera spazio', href: '#disk'}},
    {id: 'licence', level: 'warning', text: 'La licenza SIMAI Pro scade il 30 novembre.', action: {label: 'Rinnova', href: '#licence'}, acknowledge: {label: 'Contrassegna come letto'}},
  ];
  site.items = [{id: 'site', level: 'info', text: 'Il sito sarà aggiornato dalle 02:00 alle 03:00 ora di Roma. Gli ordini riprenderanno dopo le 03:00.'}];
  [admin, site].forEach((bar) => bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault()));
})();
