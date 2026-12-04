// 메뉴 버튼에는 별도의 기본 작업이 없으며 누르면 메뉴가 열립니다.
const initializeMenuButton = async () => {
  await customElements.whenDefined('sf-button');
  const button = document.querySelector('#button-menu-export');
  if (!button || button.dataset.exampleReady === 'true') return;
  button.dataset.exampleReady = 'true';
  button.menu = [
    {id: 'xlsx', text: '표 Excel', icon: 'table_view', caption: '.xlsx'},
    {id: 'csv', text: '텍스트와 구분', icon: 'description', caption: '.csv'},
    {id: 'pdf', text: '문서 PDF', icon: 'picture_as_pdf', caption: '.pdf'},
  ];
};

initializeMenuButton();
