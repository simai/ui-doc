// look="panel": one column list decides the desktop (the check) and the phone (the 전화기에 있습니다. switch);
// 단일 줄 텍스트 and 열거 사이의 선 are table-only settings, shown on the desktop alone.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const settings = document.querySelector('#settings-phone-columns');
  const status = document.querySelector('#settings-phone-status');
  if (!settings || settings.dataset.exampleReady === 'true') return;
  settings.dataset.exampleReady = 'true';
  settings.items = [
    {type: 'group', text: '열', items: [{id: 'columns', type: 'fields', text: '열', sortable: true, phoneSwitch: true, options: [
      {id: 'title', text: '주문', checked: true, phone: true, sortable: false, phoneSwitch: false},
      {id: 'client', text: '고객', checked: true, phone: true},
      {id: 'sum', text: '합계', checked: true, phone: true},
      {id: 'status', text: '상태', checked: true},
      {id: 'manager', text: '매니저', checked: true},
      {id: 'city', text: '도시'},
    ]}]},
    {type: 'group', text: '모양', items: [
      {id: 'density', type: 'choice', text: '밀도', value: 'normal', options: [{id: 'compact', text: '밀착'}, {id: 'normal', text: '일반적으로'}]},
      {id: 'nowrap', type: 'switch', text: '단일 줄 텍스트', value: false, devices: ['desktop']},
      {id: 'grid', type: 'switch', text: '열거 사이의 선', value: true, devices: ['desktop']},
    ]},
  ];
  settings.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'columns') return;
    const columns = event.detail.value ?? [];
    const desktop = columns.filter((column) => column.checked).length;
    const phone = columns.filter((column) => column.phone).length;
    status.textContent = `컴퓨터에 스피커가 있습니다.: ${desktop}, 전화기에 있습니다.: ${phone}.`;
  });
};

initialize();
