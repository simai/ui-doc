// Ce bouton ouvre le menu sans exécuter d’action principale.
const initializeMenuButton = async () => {
  await customElements.whenDefined('sf-button');
  const button = document.querySelector('#button-menu-export');
  if (!button || button.dataset.exampleReady === 'true') return;
  button.dataset.exampleReady = 'true';
  button.menu = [
    {id: 'xlsx', text: 'Tableau Excel', icon: 'table_view', caption: '.xlsx'},
    {id: 'csv', text: 'Texte délimité', icon: 'description', caption: '.csv'},
    {id: 'pdf', text: 'Document PDF', icon: 'picture_as_pdf', caption: '.pdf'},
  ];
};

initializeMenuButton();
