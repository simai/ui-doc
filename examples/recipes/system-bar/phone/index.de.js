(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const admin = document.querySelector('#phone-admin');
  const site = document.querySelector('#phone-site');
  admin.items = [
    {id: 'disk', level: 'error', text: 'Der Datenträger ist zu 98 % belegt. Websites können bald keine Dateien oder Datenbanken mehr speichern.', source: 'Server', action: {label: 'Speicherplatz freigeben', href: '#disk'}},
    {id: 'licence', level: 'warning', text: 'Die Lizenz für SIMAI Pro läuft am 30. November ab.', action: {label: 'Verlängern', href: '#licence'}, acknowledge: {label: 'Gelesen'}},
  ];
  site.items = [{id: 'site', level: 'info', text: 'Die Website wird von 00:00 bis 01:00 Uhr MEZ aktualisiert. Bestellungen sind danach wieder möglich.'}];
  [admin, site].forEach((bar) => bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault()));
})();
