// Die Seite verwaltet die Häkchen. Sie speichert checked neu und
// hält das Menü offen, damit sich mehrere Spalten nacheinander ändern lassen.
document.querySelectorAll('[data-context-menu-demo="select"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const columns = [
    {id: 'name', text: 'Bezeichnung', on: true},
    {id: 'price', text: 'Preis', on: true},
    {id: 'stock', text: 'Bestand', on: false},
    {id: 'sku', text: 'SKU', on: false},
  ];
  const render = () => {
    menu.entries = columns.map((column) => ({id: column.id, text: column.text, kind: 'check', checked: column.on, keepOpen: true}));
    result.textContent = `Sehbar: ${columns.filter((column) => column.on).map((column) => column.text).join(', ') || 'Nichts'}.`;
  };
  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const column = columns.find((item) => item.id === event.detail.id);
    if (column) column.on = event.detail.checked;
    render();
  });
});
