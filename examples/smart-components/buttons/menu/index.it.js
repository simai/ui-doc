// Il pulsante apre un menu e non ha un’azione principale separata.
const initializeMenuButton = async () => {
  await customElements.whenDefined('sf-button');
  const button = document.querySelector('#button-menu-export');
  if (!button || button.dataset.exampleReady === 'true') return;
  button.dataset.exampleReady = 'true';
  button.menu = [
    {id: 'xlsx', text: 'Tabella Excel', icon: 'table_view', caption: '.xlsx'},
    {id: 'csv', text: 'Testo con separatori', icon: 'description', caption: '.csv'},
    {id: 'pdf', text: 'Documento PDF', icon: 'picture_as_pdf', caption: '.pdf'},
  ];
};

initializeMenuButton();
