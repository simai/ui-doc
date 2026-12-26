// Con look="panel" la spunta imposta la colonna sul computer e l’interruttore «Sui telefoni» sul telefono. «Testo in una riga» e «Righe tra colonne» riguardano solo la tabella sul computer.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const settings = document.querySelector('#settings-phone-columns');
  const status = document.querySelector('#settings-phone-status');
  if (!settings || settings.dataset.exampleReady === 'true') return;
  settings.dataset.exampleReady = 'true';
  settings.items = [
    {type: 'group', text: 'Colonne', items: [{id: 'columns', type: 'fields', text: 'Colonne', sortable: true, phoneSwitch: true, options: [
      {id: 'title', text: 'Ordine', checked: true, phone: true, sortable: false, phoneSwitch: false},
      {id: 'client', text: 'Cliente', checked: true, phone: true},
      {id: 'sum', text: 'Montagna', checked: true, phone: true},
      {id: 'status', text: 'Stato', checked: true},
      {id: 'manager', text: 'Direttore', checked: true},
      {id: 'city', text: 'Città'},
    ]}]},
    {type: 'group', text: 'Aspetto', items: [
      {id: 'density', type: 'choice', text: 'Densità', value: 'normal', options: [{id: 'compact', text: 'Compatta'}, {id: 'normal', text: 'Di solito'}]},
      {id: 'nowrap', type: 'switch', text: 'Testo in una riga', value: false, devices: ['desktop']},
      {id: 'grid', type: 'switch', text: 'Righe tra colonne', value: true, devices: ['desktop']},
    ]},
  ];
  settings.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'columns') return;
    const columns = event.detail.value ?? [];
    const desktop = columns.filter((column) => column.checked).length;
    const phone = columns.filter((column) => column.phone).length;
    status.textContent = `Nel computer delle colonne: ${desktop}, al telefono: ${phone}.`;
  });
};

initialize();
