const SHOP = [
  {id: 'catalog', label: '产品目录', href: '#catalog', children: [
    {id: 'pumps', label: '水泵', href: '#pumps'},
    {id: 'filters', label: '水过滤器', href: '#filters'},
    {id: 'heaters', label: '热水器', href: '#heaters'}]},
  {id: 'delivery', label: '配送', href: '#delivery'},
  {id: 'service', label: '服务', href: '#service'},
  {id: 'about', label: '关于我们', href: '#about'},
  {id: 'contacts', label: '联系我们', href: '#contacts'}];
const FOUND = [
  {id: 'g1', group: 'goods', title: 'AquaDrill 40 潜水泵', path: '产品目录 › 水泵', href: '#g1', icon: 'water_pump'},
  {id: 'g2', group: 'goods', title: 'AquaDrill 25 地面水泵', path: '产品目录 › 水泵', href: '#g2', icon: 'water_pump'},
  {id: 'a1', group: 'pages', title: '如何选择深井泵', path: '文章', href: '#a1', icon: 'article'}];
Promise.all(['sf-menu', 'sf-header-site', 'sf-search'].map((t) => customElements.whenDefined(t))).then(() => {
  const menu = document.getElementById('shop-menu');
  const search = document.getElementById('shop-search');
  menu.setAttribute('items', JSON.stringify(SHOP));
  menu.addEventListener('sf-menu-navigate', (event) => { event.preventDefault(); menu.setAttribute('current', event.detail.id); });
  search.provider = (query) => new Promise((resolve, reject) => setTimeout(() => {
    if (document.getElementById('search-fail').checked) { reject(new Error('搜索不可用')); return; }
    const q = String(query || '').toLowerCase();
    resolve({groups: [{id: 'goods', label: '商品'}, {id: 'pages', label: '文章'}],
      items: q ? FOUND.filter((i) => (i.title + i.path).toLowerCase().includes(q)) : [],
      popular: ['深井泵', '厨下过滤器']});
  }, 250));
  search.addEventListener('sf-search-navigate', (event) => event.preventDefault());
  document.getElementById('search-open').addEventListener('click', () => search.open());
});
