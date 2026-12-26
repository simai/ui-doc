// look="panel": デスクトップ（チェック）とスマートフォン（「電話で」スイッチ）の1カラムリストが決定；「1行表示」と「列間の改行」はテーブル専用の設定で、デスクトップ画面のみで表示されます。
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const settings = document.querySelector('#settings-phone-columns');
  const status = document.querySelector('#settings-phone-status');
  if (!settings || settings.dataset.exampleReady === 'true') return;
  settings.dataset.exampleReady = 'true';
  settings.items = [
    {type: 'group', text: 'カラム', items: [{id: 'columns', type: 'fields', text: 'カラム', sortable: true, phoneSwitch: true, options: [
      {id: 'title', text: '注文', checked: true, phone: true, sortable: false, phoneSwitch: false},
      {id: 'client', text: 'クライアント', checked: true, phone: true},
      {id: 'sum', text: '合計', checked: true, phone: true},
      {id: 'status', text: 'ステータス', checked: true},
      {id: 'manager', text: 'マネージャー', checked: true},
      {id: 'city', text: '都市'},
    ]}]},
    {type: 'group', text: 'ビュー', items: [
      {id: 'density', type: 'choice', text: '密度', value: 'normal', options: [{id: 'compact', text: 'しっかり'}, {id: 'normal', text: '通常です'}]},
      {id: 'nowrap', type: 'switch', text: '1行で表示', value: false, devices: ['desktop']},
      {id: 'grid', type: 'switch', text: '列間の線', value: true, devices: ['desktop']},
    ]},
  ];
  settings.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'columns') return;
    const columns = event.detail.value ?? [];
    const desktop = columns.filter((column) => column.checked).length;
    const phone = columns.filter((column) => column.phone).length;
    status.textContent = `カラオケ用のコンピュータ: ${desktop}, スマホで: ${phone}.`;
  });
};

initialize();
