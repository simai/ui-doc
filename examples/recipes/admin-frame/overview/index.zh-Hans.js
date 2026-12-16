const MENU = [
  {group: true, label: '网站', items: [
    {id: 'pages', label: '页面', href: '#pages', icon: 'description'},
    {id: 'catalog', label: '产品目录', icon: 'category', children: [
      {id: 'goods', label: '商品', href: '#goods'},
      {id: 'filters', label: '水过滤器', href: '#filters'},
      {id: 'sections', label: '栏目', href: '#sections'}]},
    {id: 'orders', label: '订单', href: '#orders', icon: 'shopping_bag', count: 12},
    {id: 'forms', label: '表单', href: '#forms', icon: 'list_alt'}]},
  {group: true, label: '管理', items: [
    {id: 'users', label: '用户', href: '#users', icon: 'group'},
    {id: 'look', label: '外观', href: '#look', icon: 'palette'},
    {id: 'domains', label: '域名', href: '#domains', icon: 'language'},
    {id: 'backups', label: '备份', href: '#backups', icon: 'backup'}]}];
const PAGES = [
  {id: 'p1', text: '首页', supporting: '/ · 今天修改', icon: 'home'},
  {id: 'p2', text: '庭院水泵', supporting: '/catalog/pumps · 草稿', icon: 'description'},
  {id: 'p3', text: '配送与支付', supporting: '/delivery · 11月12日修改', icon: 'description'},
  {id: 'p4', text: '联系我们', supporting: '/contacts · 11月3日修改', icon: 'description'}];
Promise.all(['sf-menu', 'sf-list', 'sf-drawer', 'sf-header-page'].map((t) => customElements.whenDefined(t))).then(() => {
  const menus = document.querySelectorAll('sf-menu[data-menu="admin"]');
  const drawer = document.getElementById('frame-drawer');
  menus.forEach((menu) => menu.setAttribute('items', JSON.stringify(MENU)));
  document.getElementById('frame-pages').items = PAGES;
  document.getElementById('frame-toggle').addEventListener('click', () => drawer.toggle());
  document.addEventListener('sf-menu-navigate', (event) => {
    event.preventDefault();
    menus.forEach((menu) => menu.setAttribute('current', event.detail.id));
    if (event.detail.label) document.getElementById('frame-head').setAttribute('heading', event.detail.label);
    if (drawer.hasAttribute('open')) drawer.close();
  });
});
