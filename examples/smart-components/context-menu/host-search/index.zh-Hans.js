// 设置 search.remote 后，由宿主处理搜索。每次输入触发 sf-menu-context-search，查询词位于 detail.query。宿主查询服务端，并把首批结果写入 entries；本例用数组和定时器模拟服务端。

const SITES = [
  'example.com', 'shop.example.com', 'blog.example.com', 'docs.example.com', 'help.example.com',
  'portal.simai.ru', 'ui.simai.io', 'docara.simai.io', 'effects.simai.io', 'admin.simai.io',
  'hangzhou.example.com', 'beijing.example.com', 'shanghai.example.com', 'guangzhou.example.com', 'shenzhen.example.com',
  'news.example.com', 'store.example.com', 'careers.example.com', 'status.example.com', 'api.example.com',
];
const LIMIT = 6;

// 模拟服务端：稍后返回包含查询词的行。
const findSites = (query) => new Promise((resolve) => {
  const text = query.trim().toLowerCase();
  const found = SITES.filter((site) => site.includes(text));
  setTimeout(() => resolve({total: found.length, sites: found.slice(0, LIMIT)}), 300);
});

// 没有匹配项时宿主返回空列表；菜单保持打开，保留搜索框并显示 search.empty。
const rows = ({total, sites}, current) => [
  ...sites.map((site) => ({id: site, text: site, initials: site.slice(0, 2).toUpperCase(), kind: 'radio', checked: site === current})),
  ...(total > sites.length ? [{type: 'note', text: `共 ${total} 个网站，显示 ${sites.length} 个；请缩小搜索范围`}] : []),
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="host-search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-site]');
  const menu = demo.querySelector('sf-menu-context');
  let current = 'example.com';
  let asked = 0;
  let last = await findSites('');

  menu.search = {placeholder: '搜索网站', empty: '未找到结果', remote: true};
  menu.entries = rows(last, current);

  menu.addEventListener('sf-menu-context-search', async (event) => {
    const query = event.detail.query;
    const ticket = ++asked;
    docara.example.log('sf-menu-context-search', {query});
    const answer = await findSites(query);
    if (ticket !== asked) return; // a newer query came while this one was asked
    last = answer;
    menu.entries = rows(answer, current);
    docara.example.log('entries', `共 ${answer.total} 个，显示 ${answer.sites.length} 个`);
  });
  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `网站：${current}`;
    menu.entries = rows(last, current);
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
