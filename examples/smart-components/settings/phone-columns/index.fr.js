// En mode panel, une liste règle les colonnes sur ordinateur (case) et téléphone (interrupteur « Sur téléphone »).
// « Texte sur une ligne » et « Traits entre les colonnes » s’affichent uniquement sur ordinateur.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const settings = document.querySelector('#settings-phone-columns');
  const status = document.querySelector('#settings-phone-status');
  if (!settings || settings.dataset.exampleReady === 'true') return;
  settings.dataset.exampleReady = 'true';
  settings.items = [
    {type: 'group', text: 'Colonnes', items: [{id: 'columns', type: 'fields', text: 'Colonnes', sortable: true, phoneSwitch: true, options: [
      {id: 'title', text: 'Commande', checked: true, phone: true, sortable: false, phoneSwitch: false},
      {id: 'client', text: 'Client', checked: true, phone: true},
      {id: 'sum', text: 'Montant', checked: true, phone: true},
      {id: 'status', text: 'Statut', checked: true},
      {id: 'manager', text: 'Responsable', checked: true},
      {id: 'city', text: 'Ville'},
    ]}]},
    {type: 'group', text: 'Style', items: [
      {id: 'density', type: 'choice', text: 'Densité', value: 'normal', options: [{id: 'compact', text: 'Compact'}, {id: 'normal', text: 'Standard'}]},
      {id: 'nowrap', type: 'switch', text: 'Texte sur une ligne', value: false, devices: ['desktop']},
      {id: 'grid', type: 'switch', text: 'Traits entre les colonnes', value: true, devices: ['desktop']},
    ]},
  ];
  settings.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'columns') return;
    const columns = event.detail.value ?? [];
    const desktop = columns.filter((column) => column.checked).length;
    const phone = columns.filter((column) => column.phone).length;
    status.textContent = `Colonnes sur ordinateur: ${desktop}, sur téléphone: ${phone}.`;
  });
};

initialize();
