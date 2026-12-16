const MENU = [
  {group: true, label: 'サイト', items: [
    {id: 'pages', label: 'ページ', href: '#pages', icon: 'description'},
    {id: 'catalog', label: 'カタログ', icon: 'category', children: [
      {id: 'goods', label: '商品', href: '#goods'},
      {id: 'filters', label: '水のフィルター', href: '#filters'},
      {id: 'sections', label: 'セクション', href: '#sections'}]},
    {id: 'orders', label: '注文', href: '#orders', icon: 'shopping_bag', count: 12},
    {id: 'forms', label: '形状', href: '#forms', icon: 'list_alt'}]},
  {group: true, label: '管理', items: [
    {id: 'users', label: 'ユーザー', href: '#users', icon: 'group'},
    {id: 'look', label: 'デザイン', href: '#look', icon: 'palette'},
    {id: 'domains', label: 'ドメイン', href: '#domains', icon: 'language'},
    {id: 'backups', label: '備品コピー', href: '#backups', icon: 'backup'}]}];
const PAGES = [
  {id: 'p1', text: 'トップページ', supporting: '/ · 今日変更', icon: 'home'},
  {id: 'p2', text: 'ダッシーのためのスイッチ', supporting: '/catalog/nasosy · 下書き', icon: 'description'},
  {id: 'p3', text: '配達と支払い', supporting: '/delivery · 変更 12 11月', icon: 'description'},
  {id: 'p4', text: '連絡先', supporting: '/contacts · 変更 3 11月', icon: 'description'}];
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
