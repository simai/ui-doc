const SHORT = [{id: 'pages', label: '페이지', href: '#pages', icon: 'description'}, {id: 'orders', label: '주문', href: '#orders', icon: 'shopping_bag', count: 12}, {id: 'users', label: '사용자', href: '#users', icon: 'group'}];
const ADMIN = [{group: true, label: '사이트', items: [{id: 'pages', label: '페이지', href: '#pages', icon: 'description'}, {id: 'catalog', label: '카탈로그', icon: 'category', children: [{id: 'goods', label: '상품', href: '#goods'}, {id: 'filters', label: '정수 필터', href: '#filters'}]}, {id: 'orders', label: '주문', href: '#orders', icon: 'shopping_bag', count: 12}]}, {group: true, label: '관리', items: [{id: 'users', label: '사용자', href: '#users', icon: 'group'}, {id: 'backups', label: '백업', href: '#backups', icon: 'backup'}]}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="short"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHORT)));
  document.querySelectorAll('sf-menu[data-menu="admin"]').forEach((m) => m.setAttribute('items', JSON.stringify(ADMIN)));
});
