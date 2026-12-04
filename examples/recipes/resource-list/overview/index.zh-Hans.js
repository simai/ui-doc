// 记录列表：数据由页面管理，列表负责渲染行。搜索和状态筛选处理同一数组。无匹配项时显示可重置的空状态。点击行打开记录，“⋯”菜单提供其他操作，删除操作参见删除配方。日志显示页面收到的事件。
const sites = [
  {id: 's1', text: '北风商城', supporting: 'nord-wind.example · 商城', icon: 'storefront', state: 'on'},
  {id: 's2', text: '公司网站', supporting: 'simai.example · 企业展示站', icon: 'language', state: 'on'},
  {id: 's3', text: '旅行博客', supporting: 'travel-notes.example · 博客', icon: 'article', state: 'on', badge: {text: '证书', tone: 'warning'}},
  {id: 's4', text: '春季促销落地页', supporting: 'spring.nord-wind.example · 落地页', icon: 'campaign', state: 'off', badge: {text: '已停用', tone: 'neutral'}},
  {id: 's5', text: '文档 API', supporting: 'docs.simai.example · 文档', icon: 'menu_book', state: 'on'},
  {id: 's6', text: '合作伙伴门户', supporting: 'partners.simai.example · 门户', icon: 'handshake', state: 'on', badge: {text: '无备份', tone: 'error'}},
  {id: 's7', text: '新闻档案 2024', supporting: 'news-2024.simai.example · 博客', icon: 'article', state: 'off', badge: {text: '已停用', tone: 'neutral'}},
  {id: 's8', text: '编程学校', supporting: 'code-school.example · 课程', icon: 'school', state: 'on'},
  {id: 's9', text: '花园街咖啡馆', supporting: 'sadovaya.coffee · 企业展示站', icon: 'local_cafe', state: 'on'},
];

// 列表绘制首屏时会移动空状态插槽的内容，等几个渲染帧再查询该元素。
const settled = async (selector) => {
  for (let frame = 0; frame < 30; frame++) {
    const element = document.querySelector(selector);
    if (element) return element;
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  return null;
};

const initialize = async () => {
  await Promise.all(['sf-list', 'sf-input', 'sf-segmented', 'sf-empty-state'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#sites');
  const search = document.querySelector('#sites-search');
  const state = document.querySelector('#sites-state');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';

  let query = '';
  let shown = 'all';
  const render = () => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const items = sites.filter((site) => (shown === 'all' || Boolean(site.badge))
      && words.every((word) => `${site.text} ${site.supporting}`.toLowerCase().includes(word)));
    // 站点已停用时，行菜单中不再提供停用操作。
    list.setItems({items: items.map((site) => (site.state === 'off' ? {...site, actions: ['visit', 'copy']} : site)), options: {hasMore: false}});
  };

  list.actions = [
    {id: 'visit', text: '打开网站', icon: 'open_in_new'},
    {id: 'copy', text: '复制域名', icon: 'content_copy'},
    {id: 'stop', text: '停用', icon: 'pause_circle'},
  ];

  search.addEventListener('input', () => {
    query = String(search.value ?? '');
    render();
  });
  state.addEventListener('change', (event) => {
    shown = event.detail.value;
    render();
  });
  const empty = await settled('#sites-empty');
  empty.actions = [{id: 'reset', text: '显示全部', appearance: 'outline'}];
  empty.addEventListener('sf-empty-state-action', () => {
    query = '';
    shown = 'all';
    search.value = '';
    state.value = 'all';
    render();
  });
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'stop') return;
    const site = sites.find((entry) => entry.id === event.detail.ids[0]);
    if (!site) return;
    site.state = 'off';
    site.badge = {text: '已停用', tone: 'neutral'};
    render();
  });

  render();
};

initialize();
