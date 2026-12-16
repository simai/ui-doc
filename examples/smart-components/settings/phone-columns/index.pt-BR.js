// look="panel": one column list decides the desktop (the check) and the phone (the «No telefone» switch);
// «Texto em uma linha» and «Linhas entre colunas» are table-only settings, shown on the desktop alone.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const settings = document.querySelector('#settings-phone-columns');
  const status = document.querySelector('#settings-phone-status');
  if (!settings || settings.dataset.exampleReady === 'true') return;
  settings.dataset.exampleReady = 'true';
  settings.items = [
    {type: 'group', text: 'Colunas', items: [{id: 'columns', type: 'fields', text: 'Colunas', sortable: true, phoneSwitch: true, options: [
      {id: 'title', text: 'Pedido', checked: true, phone: true, sortable: false, phoneSwitch: false},
      {id: 'client', text: 'Cliente', checked: true, phone: true},
      {id: 'sum', text: 'Valor', checked: true, phone: true},
      {id: 'status', text: 'Status', checked: true},
      {id: 'manager', text: 'Gerente', checked: true},
      {id: 'city', text: 'Cidade'},
    ]}]},
    {type: 'group', text: 'Aparência', items: [
      {id: 'density', type: 'choice', text: 'Densidade', value: 'normal', options: [{id: 'compact', text: 'Compacto'}, {id: 'normal', text: 'Normalmente'}]},
      {id: 'nowrap', type: 'switch', text: 'Texto em uma linha', value: false, devices: ['desktop']},
      {id: 'grid', type: 'switch', text: 'Linhas entre colunas', value: true, devices: ['desktop']},
    ]},
  ];
  settings.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'columns') return;
    const columns = event.detail.value ?? [];
    const desktop = columns.filter((column) => column.checked).length;
    const phone = columns.filter((column) => column.phone).length;
    status.textContent = `No computador com colunas: ${desktop}, no celular: ${phone}.`;
  });
};

initialize();
