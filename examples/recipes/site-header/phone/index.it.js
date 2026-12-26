const SITE = [{id: 'products', label: 'Prodotti', href: '#p'}, {id: 'docs', label: 'Documentazione', href: '#d'}, {id: 'effects', label: 'Effetti', href: '#e'}, {id: 'blog', label: 'Blog', href: '#b'}];
const SHOP = [{id: 'catalog', label: 'Catalogo', href: '#catalog'}, {id: 'delivery', label: 'Consegna', href: '#delivery'}, {id: 'service', label: 'Servizio', href: '#service'}, {id: 'contacts', label: 'Contatto', href: '#contacts'}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="site"]').forEach((m) => m.setAttribute('items', JSON.stringify(SITE)));
  document.querySelectorAll('sf-menu[data-menu="shop"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHOP)));
});
