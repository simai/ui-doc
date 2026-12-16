// Le menu reprend la largeur du bouton. Le filtre possède un pied de panneau.
document.querySelectorAll('[data-context-menu-demo="width-footer"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const site = demo.querySelector('[data-menu="site"]');
  site.entries = [
    {id: 'shop', text: 'Boutique en ligne', caption: 'shop.example', current: true},
    {id: 'blog', text: 'Blog de l’entreprise avec un long nom de rubrique', caption: 'blog.example'},
    {id: 'all', text: 'Tous les sites', icon: 'apps'},
  ];
  demo.querySelectorAll('[data-menu-anchor]').forEach((anchor) => {
    const menu = demo.querySelector(`[data-menu="${anchor.dataset.menuAnchor}"]`);
    anchor.addEventListener('click', () => menu.toggleFor({anchor}));
    menu.querySelectorAll('[data-menu-close]').forEach((button) => button.addEventListener('click', () => menu.close()));
  });
});
