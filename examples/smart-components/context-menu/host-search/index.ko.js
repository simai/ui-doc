// search.remote는 메뉴 자체의 필터링을 끕니다. 검색어는 sf-menu-context-search의 detail.query로 전달됩니다. 호스트가 서버(여기서는 목록과 타이머)에 요청한 뒤 검색 결과를 entries에 넣습니다. 실제 서버처럼 처음 몇 행만 전송합니다.

const SITES = [
  'example.ru', 'shop.example.ru', 'blog.example.ru', 'docs.example.ru', 'help.example.ru',
  'portal.simai.ru', 'ui.simai.io', 'docara.simai.io', 'effects.simai.io', 'admin.simai.io',
  'kazan.example.ru', 'moscow.example.ru', 'spb.example.ru', 'novosibirsk.example.ru', 'ekb.example.ru',
  'news.example.com', 'store.example.com', 'careers.example.com', 'status.example.com', 'api.example.com',
];
const LIMIT = 6;

// 호스트 서버를 모의 구현합니다. 잠시 후 검색어가 포함된 행을 반환합니다.
const findSites = (query) => new Promise((resolve) => {
  const text = query.trim().toLowerCase();
  const found = SITES.filter((site) => site.includes(text));
  setTimeout(() => resolve({total: found.length, sites: found.slice(0, LIMIT)}), 300);
});

// 일치하는 행이 없으면 호스트는 빈 목록을 제공합니다. 메뉴는 검색 필드를 열린 상태로 유지하고 search.empty를 표시합니다.
const rows = ({total, sites}, current) => [
  ...sites.map((site) => ({id: site, text: site, initials: site.slice(0, 2).toUpperCase(), kind: 'radio', checked: site === current})),
  ...(total > sites.length ? [{type: 'note', text: `보여졌습니다. ${sites.length} 중 ${total}; 요청을 명확하게 해주세요.`}] : []),
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="host-search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-site]');
  const menu = demo.querySelector('sf-menu-context');
  let current = 'example.ru';
  let asked = 0;
  let last = await findSites('');

  menu.search = {placeholder: '웹사이트를 찾으세요.', empty: '검색 결과가 없습니다', remote: true};
  menu.entries = rows(last, current);

  menu.addEventListener('sf-menu-context-search', async (event) => {
    const query = event.detail.query;
    const ticket = ++asked;
    docara.example.log('sf-menu-context-search', {query});
    const answer = await findSites(query);
    if (ticket !== asked) return; // a newer query came while this one was asked
    last = answer;
    menu.entries = rows(answer, current);
    docara.example.log('entries', `${answer.sites.length} 중 ${answer.total}`);
  });
  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `사이트: ${current}`;
    menu.entries = rows(last, current);
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
