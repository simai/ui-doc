(async () => {
  const messages = {
    disk: {id: 'disk', level: 'error', text: 'Der Datenträger ist zu 98 % belegt. Websites können bald keine Dateien oder Datenbanken mehr speichern.', source: 'Server', time: '2026-11-14T08:58:00+03:00', action: {label: 'Speicherplatz freigeben', href: '#disk'}},
    down: {id: 'down', level: 'error', text: 'shop.example antwortet seit 12 Minuten nicht.', source: 'Website shop.example', time: '2026-11-14T08:48:00+03:00', action: {label: 'Website öffnen', href: '#site'}},
    licence: {id: 'licence', level: 'warning', text: 'Die Lizenz für SIMAI Pro läuft am 30. November ab. Anschließend erhalten Sie keine Updates mehr.', source: 'Lizenz', time: '2026-11-14T07:00:00+03:00', action: {label: 'Verlängern', href: '#licence'}, acknowledge: {label: 'Gelesen'}},
    trial: {id: 'trial', level: 'info', text: 'Der Testzeitraum endet in 9 Tagen.', source: 'Tarif', time: '2026-11-14T06:00:00+03:00', action: {label: 'Tarif wählen', href: '#tariff'}, acknowledge: {label: 'Gelesen'}},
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
