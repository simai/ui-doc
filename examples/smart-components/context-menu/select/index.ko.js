// 체크 상태는 페이지가 관리합니다. 새 checked 값을 기록하고 메뉴를 열어 두면 여러 열을 한 번에 변경할 수 있습니다.
document.querySelectorAll('[data-context-menu-demo="select"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const columns = [
    {id: 'name', text: '이름', on: true},
    {id: 'price', text: '가격', on: true},
    {id: 'stock', text: '잔여', on: false},
    {id: 'sku', text: '아티큘', on: false},
  ];
  const render = () => {
    menu.entries = columns.map((column) => ({id: column.id, text: column.text, kind: 'check', checked: column.on, keepOpen: true}));
    result.textContent = `보이는: ${columns.filter((column) => column.on).map((column) => column.text).join(', ') || '없음'}.`;
  };
  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const column = columns.find((item) => item.id === event.detail.id);
    if (column) column.on = event.detail.checked;
    render();
  });
});
