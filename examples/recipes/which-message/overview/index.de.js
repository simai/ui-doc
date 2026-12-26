(async () => {
  // Ausgeblendete Komponenten laden beim Anzeigen. Erst dann werden ihre Daten gesetzt.
  await customElements.whenDefined('sf-button');
  const fill = {
    bar: async () => {
      await customElements.whenDefined('sf-alert-bar');
      const bar = document.querySelector('#msg-bar');
      bar.items = [{id: 'disk', level: 'error', text: 'Der Datenträger ist zu 98 % belegt. Websites können bald keine Dateien oder Datenbanken mehr speichern.', source: 'Server', action: {label: 'Speicherplatz freigeben', href: '#disk'}}];
    },
    centre: async () => {
      await customElements.whenDefined('sf-list');
      document.querySelector('#msg-centre').items = [
        {id: 'n1', icon: 'cloud_done', text: 'Sicherung von shop.example ist fertig', supporting: 'Server · 03:10'},
        {id: 'n2', icon: 'person_add', text: 'Anna Kotowa zum Redaktionsteam hinzugefügt', supporting: 'Nutzer · 10:42'},
        {id: 'n3', icon: 'warning', text: 'Zertifikat von demo.example läuft in 6 Tagen ab', supporting: 'Websites · 11:05'},
        {id: 'n4', icon: 'shopping_cart', text: 'Neue Bestellung Nr. 48.215 über 124,00 €', supporting: 'Shop · 12:30'},
      ];
    },
  };
  // sf-button überträgt data-Attribute auf seine Schaltfläche. Dort lesen wir den Meldungsort.
  const what = document.querySelector('#what');
  const choose = (place) => {
    what.querySelectorAll('sf-button').forEach((host) => host.toggleAttribute('pressed', host.querySelector('button')?.dataset.place === place));
    document.querySelectorAll('[data-for]').forEach((part) => { part.hidden = part.dataset.for !== place; });
    fill[place]?.();
  };
  what.addEventListener('click', (event) => {
    const place = event.target.closest('button[data-place]')?.dataset.place;
    if (place) choose(place);
  });

  document.querySelector('#msg-bar').addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());

  document.querySelector('#msg-save').addEventListener('click', () => {
    SF.notify({status: 'success', title: 'Datensatz gespeichert', text: '„Herbstaktion“ wurde auf der Website veröffentlicht.', action: {label: 'Rückgängig', onSelect: () => {}}});
  });
  document.querySelector('#msg-offline').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'Nicht gespeichert: keine Verbindung', text: 'Ihre Änderungen bleiben im Formular.', duration: 0, action: {label: 'Erneut versuchen', onSelect: () => {}}});
  });
  document.querySelector('[data-for="form"] sf-alert').addEventListener('sf-alert-action', () => {
    document.querySelector('#msg-slug input')?.focus();
  });
})();
