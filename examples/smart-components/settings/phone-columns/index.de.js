// Das Häkchen setzt die Desktopspalte, der separate Schalter die Sichtbarkeit auf dem Smartphone. Textumbruch und Spaltentrenner gelten nur auf dem Desktop.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const settings = document.querySelector('#settings-phone-columns');
  const status = document.querySelector('#settings-phone-status');
  if (!settings || settings.dataset.exampleReady === 'true') return;
  settings.dataset.exampleReady = 'true';
  settings.items = [
    {type: 'group', text: 'Spalten', items: [{id: 'columns', type: 'fields', text: 'Spalten', sortable: true, phoneSwitch: true, options: [
      {id: 'title', text: 'Bestellung', checked: true, phone: true, sortable: false, phoneSwitch: false},
      {id: 'client', text: 'Kunde', checked: true, phone: true},
      {id: 'sum', text: 'Betrag', checked: true, phone: true},
      {id: 'status', text: 'Status', checked: true},
      {id: 'manager', text: 'Verantwortlich', checked: true},
      {id: 'city', text: 'Stadt'},
    ]}]},
    {type: 'group', text: 'Ansicht', items: [
      {id: 'density', type: 'choice', text: 'Dichte', value: 'normal', options: [{id: 'compact', text: 'Kompakt'}, {id: 'normal', text: 'Standard'}]},
      {id: 'nowrap', type: 'switch', text: 'Text in einer Zeile', value: false, devices: ['desktop']},
      {id: 'grid', type: 'switch', text: 'Vertikale Spaltentrennlinien', value: true, devices: ['desktop']},
    ]},
  ];
  settings.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'columns') return;
    const columns = event.detail.value ?? [];
    const desktop = columns.filter((column) => column.checked).length;
    const phone = columns.filter((column) => column.phone).length;
    status.textContent = `Desktopspalten: ${desktop}, auf dem Smartphone: ${phone}.`;
  });
};

initialize();
