// Este botón solo abre el menú. No tiene acción principal.
const initializeMenuButton = async () => {
  await customElements.whenDefined('sf-button');
  const button = document.querySelector('#button-menu-export');
  if (!button || button.dataset.exampleReady === 'true') return;
  button.dataset.exampleReady = 'true';
  button.menu = [
    {id: 'xlsx', text: 'Tabla Excel', icon: 'table_view', caption: '.xlsx'},
    {id: 'csv', text: 'Texto delimitado', icon: 'description', caption: '.csv'},
    {id: 'pdf', text: 'Documento PDF', icon: 'picture_as_pdf', caption: '.pdf'},
  ];
};

initializeMenuButton();
