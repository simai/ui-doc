(async () => {
  const disk = {id: 'disk', level: 'error', text: 'Der Datenträger ist zu 98 % belegt. Websites können bald keine Dateien oder Datenbanken mehr speichern.', source: 'Server', action: {label: 'Speicherplatz freigeben', href: '#disk'}};
  const licence = {id: 'licence', level: 'warning', text: 'Die Lizenz für SIMAI Pro läuft am 30. November ab.', source: 'Lizenz', action: {label: 'Verlängern', href: '#licence'}, acknowledge: {label: 'Gelesen'}};
  const trial = {id: 'trial', level: 'info', text: 'Der Testzeitraum endet in 9 Tagen.', source: 'Tarif', acknowledge: {label: 'Gelesen'}};
  const site = {id: 'site', level: 'info', text: 'Die Website wird von 00:00 bis 01:00 Uhr MEZ aktualisiert. Bestellungen sind danach wieder möglich.'};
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
