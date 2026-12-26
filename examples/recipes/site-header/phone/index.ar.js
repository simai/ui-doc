const SITE = [{id: 'products', label: 'المنتجات', href: '#p'}, {id: 'docs', label: 'التوثيق', href: '#d'}, {id: 'effects', label: 'التأثيرات', href: '#e'}, {id: 'blog', label: 'مدونة', href: '#b'}];
const SHOP = [{id: 'catalog', label: 'الكتالوج', href: '#catalog'}, {id: 'delivery', label: 'التوصيل', href: '#delivery'}, {id: 'service', label: 'الخدمة', href: '#service'}, {id: 'contacts', label: 'اتصل بنا', href: '#contacts'}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="site"]').forEach((m) => m.setAttribute('items', JSON.stringify(SITE)));
  document.querySelectorAll('sf-menu[data-menu="shop"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHOP)));
});
