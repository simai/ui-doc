// look="panel"：同一列表通过复选框控制电脑端的列，通过“在手机上显示”开关控制手机端的列。“单行文本”和“列分隔线”只在电脑端表格中显示。
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const settings = document.querySelector('#settings-phone-columns');
  const status = document.querySelector('#settings-phone-status');
  if (!settings || settings.dataset.exampleReady === 'true') return;
  settings.dataset.exampleReady = 'true';
  settings.items = [
    {type: 'group', text: '列', items: [{id: 'columns', type: 'fields', text: '列', sortable: true, phoneSwitch: true, options: [
      {id: 'title', text: '订单', checked: true, phone: true, sortable: false, phoneSwitch: false},
      {id: 'client', text: '客户', checked: true, phone: true},
      {id: 'sum', text: '金额', checked: true, phone: true},
      {id: 'status', text: '状态', checked: true},
      {id: 'manager', text: '负责人', checked: true},
      {id: 'city', text: '城市'},
    ]}]},
    {type: 'group', text: '视图', items: [
      {id: 'density', type: 'choice', text: '密度', value: 'normal', options: [{id: 'compact', text: '紧凑'}, {id: 'normal', text: '标准'}]},
      {id: 'nowrap', type: 'switch', text: '单行文本', value: false, devices: ['desktop']},
      {id: 'grid', type: 'switch', text: '列分隔线', value: true, devices: ['desktop']},
    ]},
  ];
  settings.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'columns') return;
    const columns = event.detail.value ?? [];
    const desktop = columns.filter((column) => column.checked).length;
    const phone = columns.filter((column) => column.phone).length;
    status.textContent = `电脑端显示 ${desktop} 列，手机端显示 ${phone} 列。`;
  });
};

initialize();
