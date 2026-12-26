const SITE = [{id: 'products', label: '产品', href: '#p'}, {id: 'docs', label: '文档', href: '#d'}, {id: 'effects', label: '特效', href: '#e'}, {id: 'blog', label: '博客', href: '#b'}];
const SHOP = [{id: 'catalog', label: '产品目录', href: '#catalog'}, {id: 'delivery', label: '配送', href: '#delivery'}, {id: 'service', label: '服务', href: '#service'}, {id: 'contacts', label: '联系我们', href: '#contacts'}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="site"]').forEach((m) => m.setAttribute('items', JSON.stringify(SITE)));
  document.querySelectorAll('sf-menu[data-menu="shop"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHOP)));
});
