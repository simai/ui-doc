// La page écrit le nouvel état checked et garde le menu ouvert.
// Plusieurs colonnes peuvent ainsi être activées à la suite.
document.querySelectorAll('[data-context-menu-demo="select"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const columns = [
    {id: 'name', text: 'Nom', on: true},
    {id: 'price', text: 'Prix', on: true},
    {id: 'stock', text: 'Stock', on: false},
    {id: 'sku', text: 'Référence', on: false},
  ];
  const render = () => {
    menu.entries = columns.map((column) => ({id: column.id, text: column.text, kind: 'check', checked: column.on, keepOpen: true}));
    result.textContent = `Colonnes visibles: ${columns.filter((column) => column.on).map((column) => column.text).join(', ') || 'aucun'}.`;
  };
  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const column = columns.find((item) => item.id === event.detail.id);
    if (column) column.on = event.detail.checked;
    render();
  });
});
