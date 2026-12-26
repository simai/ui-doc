// علامات الاختيار هي علامات الصفحة: فهي تكتب checked state الجديد مرة أخرى وتبقي القائمة مفتوحة ، لذلك يمكن تشغيل عدة أعمدة في زيارة واحدة.
document.querySelectorAll('[data-context-menu-demo="select"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const columns = [
    {id: 'name', text: 'الاسم', on: true},
    {id: 'price', text: 'السعر', on: true},
    {id: 'stock', text: 'المخزون', on: false},
    {id: 'sku', text: 'SKU رمز المنتج', on: false},
  ];
  const render = () => {
    menu.entries = columns.map((column) => ({id: column.id, text: column.text, kind: 'check', checked: column.on, keepOpen: true}));
    result.textContent = `مرئيا: ${columns.filter((column) => column.on).map((column) => column.text).join(', ') || 'بلا'}.`;
  };
  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const column = columns.find((item) => item.id === event.detail.id);
    if (column) column.on = event.detail.checked;
    render();
  });
});
