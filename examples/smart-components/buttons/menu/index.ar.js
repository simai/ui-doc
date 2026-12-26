// زر القائمة: لا يوجد إجراء رئيسي ، الصحافة تفتح القائمة.
const initializeMenuButton = async () => {
  await customElements.whenDefined('sf-button');
  const button = document.querySelector('#button-menu-export');
  if (!button || button.dataset.exampleReady === 'true') return;
  button.dataset.exampleReady = 'true';
  button.menu = [
    {id: 'xlsx', text: 'جدول Excel', icon: 'table_view', caption: '.xlsx'},
    {id: 'csv', text: 'نص محدد', icon: 'description', caption: '.csv'},
    {id: 'pdf', text: 'مستند PDF', icon: 'picture_as_pdf', caption: '.pdf'},
  ];
};

initializeMenuButton();
