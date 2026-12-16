const SITE = [{id: 'products', label: '제품', href: '#p'}, {id: 'docs', label: '문서', href: '#d'}, {id: 'effects', label: '효과', href: '#e'}, {id: 'blog', label: '블로그', href: '#b'}];
const SHOP = [{id: 'catalog', label: '카탈로그', href: '#catalog'}, {id: 'delivery', label: '배송', href: '#delivery'}, {id: 'service', label: '서비스', href: '#service'}, {id: 'contacts', label: '연락처', href: '#contacts'}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="site"]').forEach((m) => m.setAttribute('items', JSON.stringify(SITE)));
  document.querySelectorAll('sf-menu[data-menu="shop"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHOP)));
});
