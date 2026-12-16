const SHORT = [{id: 'pages', label: 'ページ', href: '#pages', icon: 'description'}, {id: 'orders', label: '注文', href: '#orders', icon: 'shopping_bag', count: 12}, {id: 'users', label: 'ユーザー', href: '#users', icon: 'group'}];
const ADMIN = [{group: true, label: 'サイト', items: [{id: 'pages', label: 'ページ', href: '#pages', icon: 'description'}, {id: 'catalog', label: 'カタログ', icon: 'category', children: [{id: 'goods', label: '商品', href: '#goods'}, {id: 'filters', label: '水のフィルター', href: '#filters'}]}, {id: 'orders', label: '注文', href: '#orders', icon: 'shopping_bag', count: 12}]}, {group: true, label: '管理', items: [{id: 'users', label: 'ユーザー', href: '#users', icon: 'group'}, {id: 'backups', label: '備品コピー', href: '#backups', icon: 'backup'}]}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="short"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHORT)));
  document.querySelectorAll('sf-menu[data-menu="admin"]').forEach((m) => m.setAttribute('items', JSON.stringify(ADMIN)));
});
