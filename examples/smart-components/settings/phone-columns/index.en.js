// look="panel": one column list decides the desktop (the check) and the phone (the “On mobile” switch);
// “Single-line text” and “Vertical column dividers” are table-only settings, shown on the desktop alone.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const settings = document.querySelector('#settings-phone-columns');
  const status = document.querySelector('#settings-phone-status');
  if (!settings || settings.dataset.exampleReady === 'true') return;
  settings.dataset.exampleReady = 'true';
  settings.items = [
    {type: 'group', text: 'Columns', items: [{id: 'columns', type: 'fields', text: 'Columns', sortable: true, phoneSwitch: true, options: [
      {id: 'title', text: 'Order', checked: true, phone: true, sortable: false, phoneSwitch: false},
      {id: 'client', text: 'Customer', checked: true, phone: true},
      {id: 'sum', text: 'Amount', checked: true, phone: true},
      {id: 'status', text: 'Status', checked: true},
      {id: 'manager', text: 'Manager', checked: true},
      {id: 'city', text: 'City'},
    ]}]},
    {type: 'group', text: 'View', items: [
      {id: 'density', type: 'choice', text: 'Density', value: 'normal', options: [{id: 'compact', text: 'Compact'}, {id: 'normal', text: 'Regular'}]},
      {id: 'nowrap', type: 'switch', text: 'Single-line text', value: false, devices: ['desktop']},
      {id: 'grid', type: 'switch', text: 'Vertical column dividers', value: true, devices: ['desktop']},
    ]},
  ];
  settings.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'columns') return;
    const columns = event.detail.value ?? [];
    const desktop = columns.filter((column) => column.checked).length;
    const phone = columns.filter((column) => column.phone).length;
    status.textContent = `Desktop columns: ${desktop}, on mobile: ${phone}.`;
  });
};

initialize();
