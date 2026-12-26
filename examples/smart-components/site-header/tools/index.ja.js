// 4つのソリューションを含む1つのヘッダー：検索、言語、テーマ、ユーザーメニュー
const data = {
  "groups": [
    {
      "id": "pages",
      "label": "ページ"
    },
    {
      "id": "components",
      "label": "コンポーネント"
    },
    {
      "id": "actions",
      "label": "行動"
    }
  ],
  "popular": [
    "テーブル",
    "テーマ",
    "ボタン"
  ],
  "items": [
    {
      "id": "buttons",
      "group": "components",
      "title": "ボタン",
      "path": [
        "スマートコンポーネント",
        "行動"
      ],
      "href": "/ja/smart/actions/buttons/",
      "icon": "smart_button"
    },
    {
      "id": "pagination",
      "group": "components",
      "title": "ページネーション",
      "path": [
        "スマートコンポーネント",
        "ナビゲーション"
      ],
      "href": "/ja/smart/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "目次",
      "path": [
        "スマートコンポーネント",
        "ナビゲーション"
      ],
      "href": "/ja/smart/navigation/contents/",
      "icon": "toc"
    },
    {
      "id": "table",
      "group": "pages",
      "title": "フレーム内にテーブル",
      "path": [
        "ユーティリティ",
        "テーブル"
      ],
      "href": "/ja/utilities/tables/table-frame/",
      "icon": "table",
      "text": "スクロールフレーム"
    },
    {
      "id": "themes",
      "group": "pages",
      "title": "ダークテーマ",
      "path": [
        "基本",
        "色"
      ],
      "href": "/ja/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "テーマカラー"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "スムーズなスタート",
      "path": [
        "ガイド",
        "導入"
      ],
      "href": "/ja/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "接続 cdn npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "テーマを変更する",
      "path": "チーム",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "ページのリンクをコピーする",
      "path": "チーム",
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

const languages = [{code: 'ja', name: '日本語'}, {code: 'en', name: 'English'}];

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
    result.textContent = `検索: ページが選択されました ${event.detail.href ?? event.detail.action}.`;
  });

  const languageButton = root.querySelector('[data-header-language]');
  const languageMenu = root.querySelector('[data-header-language-menu]');
  let language = 'ja';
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
    languageButton.setAttribute('aria-label', `言語: ${name}`);
    renderLanguages();
    result.textContent = `言語: ${name}.`;
  });

  const avatar = root.querySelector('[data-header-user]');
  const userMenu = root.querySelector('[data-header-user-menu]');
  userMenu.entries = [
    {type: 'heading', text: '青木 花'},
    {id: 'profile', text: 'プロフィール', icon: 'person'},
    {id: 'settings', text: '設定', icon: 'settings'},
    {type: 'separator'},
    {id: 'sign-out', text: 'ログアウト', icon: 'logout'},
  ];
  const openUser = () => userMenu.toggleFor(avatar, {align: 'end'});
  avatar.addEventListener('click', openUser);
  avatar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openUser(); }
  });
  userMenu.addEventListener('sf-menu-context-select', (event) => {
    result.textContent = `ユーザーのメニュー: ${event.detail.id}.`;
  });
};

initialize();
