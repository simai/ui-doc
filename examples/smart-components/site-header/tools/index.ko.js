// 하나의 헤더에 검색, 언어, 테마와 사용자 메뉴를 배치합니다.
const data = {
  "groups": [
    {
      "id": "pages",
      "label": "페이지"
    },
    {
      "id": "components",
      "label": "컴포넌트"
    },
    {
      "id": "actions",
      "label": "액션"
    }
  ],
  "popular": [
    "스프레드시트",
    "테마",
    "버튼"
  ],
  "items": [
    {
      "id": "buttons",
      "group": "components",
      "title": "버튼",
      "path": [
        "스마트 컴포넌트",
        "액션"
      ],
      "href": "/ru/smart-components/actions/buttons/",
      "icon": "smart_button"
    },
    {
      "id": "pagination",
      "group": "components",
      "title": "페이지네이션",
      "path": [
        "스마트 컴포넌트",
        "탐색"
      ],
      "href": "/ru/smart-components/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "목차",
      "path": [
        "스마트 컴포넌트",
        "탐색"
      ],
      "href": "/ru/smart-components/navigation/contents/",
      "icon": "toc"
    },
    {
      "id": "table",
      "group": "pages",
      "title": "프레임 안의 표",
      "path": [
        "유틸리티",
        "표"
      ],
      "href": "/ru/utilities/tables/table-frame/",
      "icon": "table",
      "text": "스크롤 프레임"
    },
    {
      "id": "themes",
      "group": "pages",
      "title": "다크 테마",
      "path": [
        "기본",
        "색상"
      ],
      "href": "/ru/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "색상"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "빠른 시작",
      "path": [
        "가이드",
        "소개"
      ],
      "href": "/ru/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "연결 cdn npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "주제를 변경",
      "path": "팀",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "페이지 링크 복사",
      "path": "팀",
      "action": "copy-link",
      "icon": "link"
    }
  ]
};

const words = (text) => String(text ?? '').toLowerCase();
const provider = async (query) => {
  const q = words(query).trim();
  if (!q) return {groups: data.groups, popular: data.popular, items: data.items.filter((item) => item.action)};
  const items = data.items.filter((item) => q.split(/\s+/).every((word) => words([item.title, item.path, item.text].flat().join(' ')).includes(word)));
  return {groups: data.groups, popular: data.popular, items};
};

const languages = [{code: 'ru', name: '러시아어'}, {code: 'en', name: 'English'}];

const initialize = async () => {
  const root = document.querySelector('[data-solution-header]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-header-site', 'sf-search', 'sf-menu-context', 'sf-avatar'].map((tag) => customElements.whenDefined(tag)));
  const result = root.querySelector('[data-header-result]');

  const search = root.querySelector('sf-search');
  search.provider = provider;
  search.addEventListener('sf-search-navigate', (event) => {
    event.preventDefault();
    result.textContent = `검색 결과 페이지가 선택되었습니다. ${event.detail.href ?? event.detail.action}.`;
  });

  const languageButton = root.querySelector('[data-header-language]');
  const languageMenu = root.querySelector('[data-header-language-menu]');
  let language = 'ru';
  const renderLanguages = () => {
    languageMenu.entries = languages.map((item) => ({id: item.code, text: item.name, lang: item.code, kind: 'radio', checked: item.code === language}));
  };
  renderLanguages();
  languageButton.addEventListener('click', () => languageMenu.toggleFor(languageButton));
  languageMenu.addEventListener('sf-menu-context-select', (event) => {
    language = event.detail.id;
    SF.language.use(language);
    root.lang = language;
    const name = languages.find((item) => item.code === language).name;
    languageButton.setAttribute('aria-label', `언어: ${name}`);
    renderLanguages();
    result.textContent = `언어: ${name}.`;
  });

  const avatar = root.querySelector('[data-header-user]');
  const userMenu = root.querySelector('[data-header-user-menu]');
  userMenu.entries = [
    {type: 'heading', text: '안나 벨로바'},
    {id: 'profile', text: '프로필', icon: 'person'},
    {id: 'settings', text: '설정', icon: 'settings'},
    {type: 'separator'},
    {id: 'sign-out', text: '로그아웃', icon: 'logout'},
  ];
  const openUser = () => userMenu.toggleFor(avatar, {align: 'end'});
  avatar.addEventListener('click', openUser);
  avatar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openUser(); }
  });
  userMenu.addEventListener('sf-menu-context-select', (event) => {
    result.textContent = `사용자 메뉴: ${event.detail.id}.`;
  });
};

initialize();
