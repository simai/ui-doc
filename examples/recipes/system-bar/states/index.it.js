(async () => {
  const disk = {id: 'disk', level: 'error', text: 'Il disco è pieno al 98%. I siti non saranno presto in grado di salvare file o modifiche al database.', source: 'Server', action: {label: 'Libera spazio', href: '#disk'}};
  const licence = {id: 'licence', level: 'warning', text: 'La licenza SIMAI Pro scade il 30 novembre.', source: 'Licenza', action: {label: 'Rinnova', href: '#licence'}, acknowledge: {label: 'Contrassegna come letto'}};
  const trial = {id: 'trial', level: 'info', text: 'Il processo termina in 9 giorni.', source: 'Piano', acknowledge: {label: 'Contrassegna come letto'}};
  const site = {id: 'site', level: 'info', text: 'Il sito sarà aggiornato dalle 02:00 alle 03:00 ora di Roma. Gli ordini riprenderanno dopo le 03:00.'};
  await customElements.whenDefined('sf-alert-bar');
  const put = (id, items) => {
    const bar = document.querySelector(id);
    bar.items = items;
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  };
  put('#st-error', [disk]);
  put('#st-warning', [licence]);
  put('#st-many', [disk, licence, trial]);
  put('#st-site', [site]);
})();
