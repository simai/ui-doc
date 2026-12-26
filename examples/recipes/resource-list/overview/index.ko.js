// 데이터는 페이지가 관리하고 행은 목록이 렌더링합니다. 검색과 ‘전체/문제가 있는 사이트’ 선택은 같은 배열을 필터링합니다. 결과가 없으면 복귀 동작 하나가 있는 빈 상태를 표시합니다. 행을 열면 레코드로 이동하고 ‘⋯’ 메뉴에서 다른 작업을 선택합니다.
const sites = [
  {id: 's1', text: '노스윈드 상점', supporting: 'nord-wind.ru · 상점', icon: 'storefront', state: 'on'},
  {id: 's2', text: '기업 웹사이트', supporting: 'simai.example · 비즈니스 카드', icon: 'language', state: 'on'},
  {id: 's3', text: '여행 블로그', supporting: 'travel-notes.ru · 블로그', icon: 'article', state: 'on', badge: {text: '인증서', tone: 'warning'}},
  {id: 's4', text: '봄 행동 랜딩', supporting: 'spring.nord-wind.ru · 렌딩', icon: 'campaign', state: 'off', badge: {text: '중단된', tone: 'neutral'}},
  {id: 's5', text: '문서 API', supporting: 'docs.simai.example · 문서', icon: 'menu_book', state: 'on'},
  {id: 's6', text: '파트너 포털', supporting: 'partners.simai.example · 포털', icon: 'handshake', state: 'on', badge: {text: '복사본 없음', tone: 'error'}},
  {id: 's7', text: '뉴스 아카이브 2024', supporting: 'news-2024.simai.example · 블로그', icon: 'article', state: 'off', badge: {text: '중단된', tone: 'neutral'}},
  {id: 's8', text: '프로그래밍 학교', supporting: 'code-school.ru · 코스', icon: 'school', state: 'on'},
  {id: 's9', text: '정원에서 커피', supporting: 'sadovaya.coffee · 비즈니스 카드', icon: 'local_cafe', state: 'on'},
];

// 목록은 첫 렌더링 중 빈 상태 슬롯의 요소를 옮깁니다. 요소를 참조하기 전에 몇 프레임 기다립니다.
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
    // 이미 중지된 사이트에서는 중지 작업을 메뉴에서 제외합니다.
    list.setItems({items: items.map((site) => (site.state === 'off' ? {...site, actions: ['visit', 'copy']} : site)), options: {hasMore: false}});
  };

  list.actions = [
    {id: 'visit', text: '사이트 열기', icon: 'open_in_new'},
    {id: 'copy', text: '도메인을 복사하기', icon: 'content_copy'},
    {id: 'stop', text: '중지', icon: 'pause_circle'},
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
  empty.actions = [{id: 'reset', text: '모두 보기', appearance: 'outline'}];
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
    site.badge = {text: '중단된', tone: 'neutral'};
    render();
  });

  render();
};

initialize();
