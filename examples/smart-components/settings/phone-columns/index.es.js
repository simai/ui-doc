// look="panel": una lista de columnas decide el escritorio (la comprobación) y el teléfono (el interruptor “En el móvil”); “Single-line texto” y “Divisores de columna verticales” son table-only ajustes, mostrados en el escritorio solo.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const settings = document.querySelector('#settings-phone-columns');
  const status = document.querySelector('#settings-phone-status');
  if (!settings || settings.dataset.exampleReady === 'true') return;
  settings.dataset.exampleReady = 'true';
  settings.items = [
    {type: 'group', text: 'Columnas', items: [{id: 'columns', type: 'fields', text: 'Columnas', sortable: true, phoneSwitch: true, options: [
      {id: 'title', text: 'Pedido', checked: true, phone: true, sortable: false, phoneSwitch: false},
      {id: 'client', text: 'Cliente', checked: true, phone: true},
      {id: 'sum', text: 'Importe', checked: true, phone: true},
      {id: 'status', text: 'Estado', checked: true},
      {id: 'manager', text: 'Administrador', checked: true},
      {id: 'city', text: 'Ciudad'},
    ]}]},
    {type: 'group', text: 'Vista', items: [
      {id: 'density', type: 'choice', text: 'Densidad', value: 'normal', options: [{id: 'compact', text: 'Compacta'}, {id: 'normal', text: 'Normal'}]},
      {id: 'nowrap', type: 'switch', text: 'Texto en una línea', value: false, devices: ['desktop']},
      {id: 'grid', type: 'switch', text: 'Líneas entre columnas', value: true, devices: ['desktop']},
    ]},
  ];
  settings.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'columns') return;
    const columns = event.detail.value ?? [];
    const desktop = columns.filter((column) => column.checked).length;
    const phone = columns.filter((column) => column.phone).length;
    status.textContent = `En el ordenador con columnas: ${desktop}, En el teléfono: ${phone}.`;
  });
};

initialize();
