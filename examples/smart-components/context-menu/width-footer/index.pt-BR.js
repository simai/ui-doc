// O menu do site tem exatamente a mesma largura do botão; o filtro possui um rodapé.
document.querySelectorAll('[data-context-menu-demo="width-footer"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const site = demo.querySelector('[data-menu="site"]');
  site.entries = [
    {id: 'shop', text: 'Loja virtual', caption: 'shop.example', current: true},
    {id: 'blog', text: 'Blog da empresa com um nome de seção longo', caption: 'blog.example'},
    {id: 'all', text: 'Todos os sites', icon: 'apps'},
  ];
  demo.querySelectorAll('[data-menu-anchor]').forEach((anchor) => {
    const menu = demo.querySelector(`[data-menu="${anchor.dataset.menuAnchor}"]`);
    anchor.addEventListener('click', () => menu.toggleFor({anchor}));
    menu.querySelectorAll('[data-menu-close]').forEach((button) => button.addEventListener('click', () => menu.close()));
  });
});
