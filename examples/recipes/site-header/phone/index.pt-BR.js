const SITE = [{id: 'products', label: 'Produtos', href: '#p'}, {id: 'docs', label: 'Documentação', href: '#d'}, {id: 'effects', label: 'Efeitos', href: '#e'}, {id: 'blog', label: 'Blog', href: '#b'}];
const SHOP = [{id: 'catalog', label: 'Catálogo', href: '#catalog'}, {id: 'delivery', label: 'Entrega', href: '#delivery'}, {id: 'service', label: 'Serviço', href: '#service'}, {id: 'contacts', label: 'Contato', href: '#contacts'}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="site"]').forEach((m) => m.setAttribute('items', JSON.stringify(SITE)));
  document.querySelectorAll('sf-menu[data-menu="shop"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHOP)));
});
