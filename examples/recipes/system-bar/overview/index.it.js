(async () => {
  const messages = {
    disk: {id: 'disk', level: 'error', text: 'Il disco è pieno al 98%. I siti non saranno presto in grado di salvare file o modifiche al database.', source: 'Server', time: '2026-11-14T08:58:00+01:00', action: {label: 'Libera spazio', href: '#disk'}},
    down: {id: 'down', level: 'error', text: 'shop.example.com non risponde da 12 minuti.', source: 'Sito: shop.example.com', time: '2026-11-14T08:48:00+01:00', action: {label: 'Apri sito', href: '#site'}},
    licence: {id: 'licence', level: 'warning', text: 'La licenza SIMAI Pro scade il 30 novembre. Gli aggiornamenti si interromperanno dopo tale data.', source: 'Licenza', time: '2026-11-14T07:00:00+01:00', action: {label: 'Rinnova', href: '#licence'}, acknowledge: {label: 'Contrassegna come letto'}},
    trial: {id: 'trial', level: 'info', text: 'Il processo termina in 9 giorni.', source: 'Piano', time: '2026-11-14T06:00:00+01:00', action: {label: 'Scegli un piano', href: '#tariff'}, acknowledge: {label: 'Contrassegna come letto'}},
  };
  const sets = {
    one: [messages.licence],
    many: [messages.licence, messages.disk, messages.down, messages.trial],
    error: [messages.disk],
    none: [],
  };
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#bar-main');
  const seen = new Set();
  let current = 'many';
  const show = () => { bar.items = sets[current].filter((item) => !seen.has(item.id)); };
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => { seen.add(event.detail?.id); show(); });
  document.querySelector('#bar-state').addEventListener('sf-button-group-change', (event) => {
    current = event.detail?.value ?? current;
    seen.clear();
    show();
  });
  show();
})();
