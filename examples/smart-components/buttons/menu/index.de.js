// Diese Schaltfläche hat keine eigene Hauptaktion. Sie öffnet das Menü.
const initializeMenuButton = async () => {
  await customElements.whenDefined('sf-button');
  const button = document.querySelector('#button-menu-export');
  if (!button || button.dataset.exampleReady === 'true') return;
  button.dataset.exampleReady = 'true';
  button.menu = [
    {id: 'xlsx', text: 'Tabelle Excel', icon: 'table_view', caption: '.xlsx'},
    {id: 'csv', text: 'Text mit Trennzeichen', icon: 'description', caption: '.csv'},
    {id: 'pdf', text: 'Dokument PDF', icon: 'picture_as_pdf', caption: '.pdf'},
  ];
};

initializeMenuButton();
