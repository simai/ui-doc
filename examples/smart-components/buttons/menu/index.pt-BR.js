// O botão de menu: sem ação principal, o toque abre o menu.
const initializeMenuButton = async () => {
  await customElements.whenDefined('sf-button');
  const button = document.querySelector('#button-menu-export');
  if (!button || button.dataset.exampleReady === 'true') return;
  button.dataset.exampleReady = 'true';
  button.menu = [
    {id: 'xlsx', text: 'Tabela Excel', icon: 'table_view', caption: '.xlsx'},
    {id: 'csv', text: 'Texto com separadores', icon: 'description', caption: '.csv'},
    {id: 'pdf', text: 'Documento PDF', icon: 'picture_as_pdf', caption: '.pdf'},
  ];
};

initializeMenuButton();
