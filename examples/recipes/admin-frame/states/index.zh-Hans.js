const SHORT = [{id: 'pages', label: '页面', href: '#pages', icon: 'description'}, {id: 'orders', label: '订单', href: '#orders', icon: 'shopping_bag', count: 12}, {id: 'users', label: '用户', href: '#users', icon: 'group'}];
const ADMIN = [{group: true, label: '网站', items: [{id: 'pages', label: '页面', href: '#pages', icon: 'description'}, {id: 'catalog', label: '产品目录', icon: 'category', children: [{id: 'goods', label: '商品', href: '#goods'}, {id: 'filters', label: '水过滤器', href: '#filters'}]}, {id: 'orders', label: '订单', href: '#orders', icon: 'shopping_bag', count: 12}]}, {group: true, label: '管理', items: [{id: 'users', label: '用户', href: '#users', icon: 'group'}, {id: 'backups', label: '备份', href: '#backups', icon: 'backup'}]}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="short"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHORT)));
  document.querySelectorAll('sf-menu[data-menu="admin"]').forEach((m) => m.setAttribute('items', JSON.stringify(ADMIN)));
});
