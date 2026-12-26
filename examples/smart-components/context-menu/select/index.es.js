// Marcas de verificación son de la página: escribe el nuevo estado comprobado de nuevo y mantiene el menú abierto, por lo que varias columnas se pueden girar en una visita.
document.querySelectorAll('[data-context-menu-demo="select"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const columns = [
    {id: 'name', text: 'Nombre', on: true},
    {id: 'price', text: 'Precio', on: true},
    {id: 'stock', text: 'Restante', on: false},
    {id: 'sku', text: 'Referencia del producto', on: false},
  ];
  const render = () => {
    menu.entries = columns.map((column) => ({id: column.id, text: column.text, kind: 'check', checked: column.on, keepOpen: true}));
    result.textContent = `Visibles: ${columns.filter((column) => column.on).map((column) => column.text).join(', ') || 'nada'}.`;
  };
  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const column = columns.find((item) => item.id === event.detail.id);
    if (column) column.on = event.detail.checked;
    render();
  });
});
