// 页头集成搜索、语言选择、主题切换和用户菜单。
const data = {
  "groups": [
    {
      "id": "pages",
      "label": "页面"
    },
    {
      "id": "components",
      "label": "组件"
    },
    {
      "id": "actions",
      "label": "操作"
    }
  ],
  "popular": [
    "表格",
    "主题",
    "按钮"
  ],
  "items": [
    {
      "id": "buttons",
      "group": "components",
      "title": "按钮",
      "path": [
        "Smart 组件",
        "操作"
      ],
      "href": "/zh-hans/smart/actions/buttons/",
      "icon": "smart_button"
    },
    {
      "id": "pagination",
      "group": "components",
      "title": "分页",
      "path": [
        "Smart 组件",
        "导航"
      ],
      "href": "/zh-hans/smart/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "目录",
      "path": [
        "Smart 组件",
        "导航"
      ],
      "href": "/zh-hans/smart/navigation/contents/",
      "icon": "toc"
    },
    {
      "id": "table",
      "group": "pages",
      "title": "带边框的表格",
      "path": [
        "工具类",
        "表格"
      ],
      "href": "/zh-hans/utilities/tables/table-frame/",
      "icon": "table",
      "text": "边框 滚动"
    },
    {
      "id": "themes",
      "group": "pages",
      "title": "深色主题",
      "path": [
        "基础",
        "颜色"
      ],
      "href": "/zh-hans/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "主题 颜色"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "快速入门",
      "path": [
        "指南",
        "简介"
      ],
      "href": "/zh-hans/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "接入 CDN npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "切换主题",
      "path": "命令",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "复制页面链接",
      "path": "命令",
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

const languages = [{code: 'zh-Hans', name: '简体中文'}, {code: 'en', name: 'English'}];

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
    result.textContent = `已选择搜索结果：${event.detail.href ?? event.detail.action}。`;
  });

  const languageButton = root.querySelector('[data-header-language]');
  const languageMenu = root.querySelector('[data-header-language-menu]');
  let language = 'zh-Hans';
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
    languageButton.setAttribute('aria-label', `语言：${name}`);
    renderLanguages();
    result.textContent = `语言：${name}。`;
  });

  const avatar = root.querySelector('[data-header-user]');
  const userMenu = root.querySelector('[data-header-user-menu]');
  userMenu.entries = [
    {type: 'heading', text: '林悦'},
    {id: 'profile', text: '个人资料', icon: 'person'},
    {id: 'settings', text: '设置', icon: 'settings'},
    {type: 'separator'},
    {id: 'sign-out', text: '退出登录', icon: 'logout'},
  ];
  const openUser = () => userMenu.toggleFor(avatar, {align: 'end'});
  avatar.addEventListener('click', openUser);
  avatar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openUser(); }
  });
  userMenu.addEventListener('sf-menu-context-select', (event) => {
    result.textContent = `用户菜单：${event.detail.id}。`;
  });
};

initialize();
