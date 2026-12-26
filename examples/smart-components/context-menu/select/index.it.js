// La pagina aggiorna checked e mantiene aperto il menu. Puoi così selezionare più colonne in una sola volta.
document.querySelectorAll('[data-context-menu-demo="select"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const columns = [
    {id: 'name', text: 'Nome', on: true},
    {id: 'price', text: 'Prezzo', on: true},
    {id: 'stock', text: 'Disponibilità residua', on: false},
    {id: 'sku', text: 'Codice articolo', on: false},
  ];
  const render = () => {
    menu.entries = columns.map((column) => ({id: column.id, text: column.text, kind: 'check', checked: column.on, keepOpen: true}));
    result.textContent = `Visibili: ${columns.filter((column) => column.on).map((column) => column.text).join(', ') || 'nessuna azione'}.`;
  };
  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const column = columns.find((item) => item.id === event.detail.id);
    if (column) column.on = event.detail.checked;
    render();
  });
});
