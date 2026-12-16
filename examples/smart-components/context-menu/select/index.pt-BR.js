// Os marcadores de verificação são os elementos da página: eles escrevem o novo estado de verificação de volta e mantêm o menu aberto, permitindo que várias colunas sejam ativadas em uma única visita.
document.querySelectorAll('[data-context-menu-demo="select"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const columns = [
    {id: 'name', text: 'Nome', on: true},
    {id: 'price', text: 'Preço', on: true},
    {id: 'stock', text: 'Restante', on: false},
    {id: 'sku', text: 'Código', on: false},
  ];
  const render = () => {
    menu.entries = columns.map((column) => ({id: column.id, text: column.text, kind: 'check', checked: column.on, keepOpen: true}));
    result.textContent = `Visível: ${columns.filter((column) => column.on).map((column) => column.text).join(', ') || 'nenhum'}.`;
  };
  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const column = columns.find((item) => item.id === event.detail.id);
    if (column) column.on = event.detail.checked;
    render();
  });
});
