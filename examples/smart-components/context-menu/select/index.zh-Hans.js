// 页面回写 checked 状态，并保持菜单打开，方便一次更改多列。
document.querySelectorAll('[data-context-menu-demo="select"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const columns = [
    {id: 'name', text: '名称', on: true},
    {id: 'price', text: '价格', on: true},
    {id: 'stock', text: '库存', on: false},
    {id: 'sku', text: '货号', on: false},
  ];
  const render = () => {
    menu.entries = columns.map((column) => ({id: column.id, text: column.text, kind: 'check', checked: column.on, keepOpen: true}));
    result.textContent = `当前显示：${columns.filter((column) => column.on).map((column) => column.text).join(', ') || '无'}.`;
  };
  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const column = columns.find((item) => item.id === event.detail.id);
    if (column) column.on = event.detail.checked;
    render();
  });
});
