// 主操作のないメニューボタンです。押すとメニューが開きます。
const initializeMenuButton = async () => {
  await customElements.whenDefined('sf-button');
  const button = document.querySelector('#button-menu-export');
  if (!button || button.dataset.exampleReady === 'true') return;
  button.dataset.exampleReady = 'true';
  button.menu = [
    {id: 'xlsx', text: 'テーブル Excel', icon: 'table_view', caption: '.xlsx'},
    {id: 'csv', text: 'テキストとセパレータ', icon: 'description', caption: '.csv'},
    {id: 'pdf', text: 'ドキュメント PDF', icon: 'picture_as_pdf', caption: '.pdf'},
  ];
};

initializeMenuButton();
