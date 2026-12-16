const SHOP = [
  {id: 'catalog', label: '카탈로그', href: '#catalog', children: [
    {id: 'pumps', label: '펌프', href: '#pumps'},
    {id: 'filters', label: '정수 필터', href: '#filters'},
    {id: 'heaters', label: '물열기', href: '#heaters'}]},
  {id: 'delivery', label: '배송', href: '#delivery'},
  {id: 'service', label: '서비스', href: '#service'},
  {id: 'about', label: '회사 소개', href: '#about'},
  {id: 'contacts', label: '연락처', href: '#contacts'}];
const FOUND = [
  {id: 'g1', group: 'goods', title: '아쿠아부르 수중 펌프-40', path: '카탈로그 › 펌프', href: '#g1', icon: 'water_pump'},
  {id: 'g2', group: 'goods', title: '아쿠아부르-25 지상 펌프', path: '카탈로그 › 펌프', href: '#g2', icon: 'water_pump'},
  {id: 'a1', group: 'pages', title: '벽돌을위한 펌프를 선택하는 방법', path: '게시글', href: '#a1', icon: 'article'}];
Promise.all(['sf-menu', 'sf-header-site', 'sf-search'].map((t) => customElements.whenDefined(t))).then(() => {
  const menu = document.getElementById('shop-menu');
  const search = document.getElementById('shop-search');
  menu.setAttribute('items', JSON.stringify(SHOP));
  menu.addEventListener('sf-menu-navigate', (event) => { event.preventDefault(); menu.setAttribute('current', event.detail.id); });
  search.provider = (query) => new Promise((resolve, reject) => setTimeout(() => {
    if (document.getElementById('search-fail').checked) { reject(new Error('검색이 접근할 수 없음')); return; }
    const q = String(query || '').toLowerCase();
    resolve({groups: [{id: 'goods', label: '상품'}, {id: 'pages', label: '게시글'}],
      items: q ? FOUND.filter((i) => (i.title + i.path).toLowerCase().includes(q)) : [],
      popular: ['펌프를 위한 펌프', '벽돌 아래의 필터']});
  }, 250));
  search.addEventListener('sf-search-navigate', (event) => event.preventDefault());
  document.getElementById('search-open').addEventListener('click', () => search.open());
});
