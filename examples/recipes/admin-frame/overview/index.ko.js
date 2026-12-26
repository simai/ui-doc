const MENU = [
  {group: true, label: '사이트', items: [
    {id: 'pages', label: '페이지', href: '#pages', icon: 'description'},
    {id: 'catalog', label: '카탈로그', icon: 'category', children: [
      {id: 'goods', label: '상품', href: '#goods'},
      {id: 'filters', label: '정수 필터', href: '#filters'},
      {id: 'sections', label: '섹션', href: '#sections'}]},
    {id: 'orders', label: '주문', href: '#orders', icon: 'shopping_bag', count: 12},
    {id: 'forms', label: '양식', href: '#forms', icon: 'list_alt'}]},
  {group: true, label: '관리', items: [
    {id: 'users', label: '사용자', href: '#users', icon: 'group'},
    {id: 'look', label: '화면 디자인', href: '#look', icon: 'palette'},
    {id: 'domains', label: '도메인', href: '#domains', icon: 'language'},
    {id: 'backups', label: '백업', href: '#backups', icon: 'backup'}]}];
const PAGES = [
  {id: 'p1', text: '홈', supporting: '/ · 오늘 수정됨', icon: 'home'},
  {id: 'p2', text: '전원주택용 펌프', supporting: '/catalog/nasosy · 초안', icon: 'description'},
  {id: 'p3', text: '배송 및 결제', supporting: '/delivery · 수정일 11월 12일', icon: 'description'},
  {id: 'p4', text: '연락처', supporting: '/contacts · 수정일 11월 3일', icon: 'description'}];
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
