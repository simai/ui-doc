// El menú del sitio es exactamente tan ancho como su botón; el filtro tiene un pie de página.
document.querySelectorAll('[data-context-menu-demo="width-footer"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const site = demo.querySelector('[data-menu="site"]');
  site.entries = [
    {id: 'shop', text: 'Tienda en línea', caption: 'shop.example', current: true},
    {id: 'blog', text: 'Blog de empresa con un nombre de sección largo', caption: 'blog.example'},
    {id: 'all', text: 'Todos los sitios', icon: 'apps'},
  ];
  demo.querySelectorAll('[data-menu-anchor]').forEach((anchor) => {
    const menu = demo.querySelector(`[data-menu="${anchor.dataset.menuAnchor}"]`);
    anchor.addEventListener('click', () => menu.toggleFor({anchor}));
    menu.querySelectorAll('[data-menu-close]').forEach((button) => button.addEventListener('click', () => menu.close()));
  });
});
