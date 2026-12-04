const SITE = [{id: 'products', label: '製品', href: '#p'}, {id: 'docs', label: 'ドキュメント', href: '#d'}, {id: 'effects', label: 'エフェクト', href: '#e'}, {id: 'blog', label: 'ブログ', href: '#b'}];
const SHOP = [{id: 'catalog', label: 'カタログ', href: '#catalog'}, {id: 'delivery', label: '配送', href: '#delivery'}, {id: 'service', label: 'サービス', href: '#service'}, {id: 'contacts', label: '連絡先', href: '#contacts'}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="site"]').forEach((m) => m.setAttribute('items', JSON.stringify(SITE)));
  document.querySelectorAll('sf-menu[data-menu="shop"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHOP)));
});
