// Look — "panel": قائمة عمود واحد تقرر سطح المكتب (الشيك) والهاتف (مفتاح  —   —   — ) ؛  —   —   —  و  —   —   —  هي إعدادات table-only ، تظهر على سطح المكتب وحده.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const settings = document.querySelector('#settings-phone-columns');
  const status = document.querySelector('#settings-phone-status');
  if (!settings || settings.dataset.exampleReady === 'true') return;
  settings.dataset.exampleReady = 'true';
  settings.items = [
    {type: 'group', text: 'الأعمدة', items: [{id: 'columns', type: 'fields', text: 'الأعمدة', sortable: true, phoneSwitch: true, options: [
      {id: 'title', text: 'الطلب', checked: true, phone: true, sortable: false, phoneSwitch: false},
      {id: 'client', text: 'العملاء', checked: true, phone: true},
      {id: 'sum', text: 'المبلغ', checked: true, phone: true},
      {id: 'status', text: 'الحالة', checked: true},
      {id: 'manager', text: 'مدير', checked: true},
      {id: 'city', text: 'المدينة'},
    ]}]},
    {type: 'group', text: 'عرض', items: [
      {id: 'density', type: 'choice', text: 'الكثافة', value: 'normal', options: [{id: 'compact', text: 'مضغوط'}, {id: 'normal', text: 'عادي'}]},
      {id: 'nowrap', type: 'switch', text: 'نص أحادي السطر', value: false, devices: ['desktop']},
      {id: 'grid', type: 'switch', text: 'فواصل العمود العمودي', value: true, devices: ['desktop']},
    ]},
  ];
  settings.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'columns') return;
    const columns = event.detail.value ?? [];
    const desktop = columns.filter((column) => column.checked).length;
    const phone = columns.filter((column) => column.phone).length;
    status.textContent = `أعمدة سطح المكتب: ${desktop}, على الهاتف المحمول: ${phone}.`;
  });
};

initialize();
