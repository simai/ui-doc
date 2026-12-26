// 菜单按钮没有独立的主要操作，点击即打开菜单。
const initializeMenuButton = async () => {
  await customElements.whenDefined('sf-button');
  const button = document.querySelector('#button-menu-export');
  if (!button || button.dataset.exampleReady === 'true') return;
  button.dataset.exampleReady = 'true';
  button.menu = [
    {id: 'xlsx', text: 'Excel 表格', icon: 'table_view', caption: '.xlsx'},
    {id: 'csv', text: '分隔文本', icon: 'description', caption: '.csv'},
    {id: 'pdf', text: 'PDF 文档', icon: 'picture_as_pdf', caption: '.pdf'},
  ];
};

initializeMenuButton();
