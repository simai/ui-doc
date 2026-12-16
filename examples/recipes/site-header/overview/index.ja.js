const SHOP = [
  {id: 'catalog', label: 'カタログ', href: '#catalog', children: [
    {id: 'pumps', label: 'ポンプ', href: '#pumps'},
    {id: 'filters', label: '水のフィルター', href: '#filters'},
    {id: 'heaters', label: '水温', href: '#heaters'}]},
  {id: 'delivery', label: '配送', href: '#delivery'},
  {id: 'service', label: 'サービス', href: '#service'},
  {id: 'about', label: '会社情報', href: '#about'},
  {id: 'contacts', label: '連絡先', href: '#contacts'}];
const FOUND = [
  {id: 'g1', group: 'goods', title: '水泳水族館-40', path: 'カタログ › ポンプ', href: '#g1', icon: 'water_pump'},
  {id: 'g2', group: 'goods', title: '表面水族館-25', path: 'カタログ › ポンプ', href: '#g2', icon: 'water_pump'},
  {id: 'a1', group: 'pages', title: 'どうやってスカイダのためのポンプを選ぶか', path: '記事', href: '#a1', icon: 'article'}];
Promise.all(['sf-menu', 'sf-header-site', 'sf-search'].map((t) => customElements.whenDefined(t))).then(() => {
  const menu = document.getElementById('shop-menu');
  const search = document.getElementById('shop-search');
  menu.setAttribute('items', JSON.stringify(SHOP));
  menu.addEventListener('sf-menu-navigate', (event) => { event.preventDefault(); menu.setAttribute('current', event.detail.id); });
  search.provider = (query) => new Promise((resolve, reject) => setTimeout(() => {
    if (document.getElementById('search-fail').checked) { reject(new Error('検索が不利用')); return; }
    const q = String(query || '').toLowerCase();
    resolve({groups: [{id: 'goods', label: '商品'}, {id: 'pages', label: '記事'}],
      items: q ? FOUND.filter((i) => (i.title + i.path).toLowerCase().includes(q)) : [],
      popular: ['スカイダのポンプ', 'フィルター 洗濯物']});
  }, 250));
  search.addEventListener('sf-search-navigate', (event) => event.preventDefault());
  document.getElementById('search-open').addEventListener('click', () => search.open());
});
