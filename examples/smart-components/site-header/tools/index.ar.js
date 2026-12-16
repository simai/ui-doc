// رأس واحد مع جميع الحلول الأربعة: البحث واللغة والموضوع وقائمة المستخدم.
const data = {
  "groups": [
    {
      "id": "pages",
      "label": "الصفحات"
    },
    {
      "id": "components",
      "label": "المكوّنات"
    },
    {
      "id": "actions",
      "label": "الإجراءات"
    }
  ],
  "popular": [
    "جدول بيانات",
    "السمة",
    "زر"
  ],
  "items": [
    {
      "id": "buttons",
      "group": "components",
      "title": "أزرار",
      "path": [
        "المكوّنات الذكية",
        "الإجراءات"
      ],
      "href": "/ar/smart/actions/buttons/",
      "icon": "smart_button"
    },
    {
      "id": "pagination",
      "group": "components",
      "title": "التنقّل بين الصفحات",
      "path": [
        "المكوّنات الذكية",
        "التنقّل"
      ],
      "href": "/ar/smart/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "جدول المحتويات",
      "path": [
        "المكوّنات الذكية",
        "التنقّل"
      ],
      "href": "/ar/smart/navigation/contents/",
      "icon": "toc"
    },
    {
      "id": "table",
      "group": "pages",
      "title": "جدول داخل إطار",
      "path": [
        "الأدوات المساعدة",
        "الجداول"
      ],
      "href": "/ar/utilities/tables/table-frame/",
      "icon": "table",
      "text": "تمرير الحدود"
    },
    {
      "id": "themes",
      "group": "pages",
      "title": "السمة الداكنة",
      "path": [
        "أساسيات أساسية",
        "اللون"
      ],
      "href": "/ar/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "لون الموضوع"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "بداية سريعة",
      "path": [
        "الدليل",
        "مقدمة"
      ],
      "href": "/ar/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "الإعداد cdn npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "تبديل السمة",
      "path": "فريق العمل",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "انسخ رابط الصفحة",
      "path": "فريق العمل",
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

const languages = [{code: 'ru', name: 'الروسية'}, {code: 'en', name: 'English'}];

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
    result.textContent = `البحث: صفحة مختارة ${event.detail.href ?? event.detail.action}.`;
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
    languageButton.setAttribute('aria-label', `اللغة: ${name}`);
    renderLanguages();
    result.textContent = `اللغة: ${name}.`;
  });

  const avatar = root.querySelector('[data-header-user]');
  const userMenu = root.querySelector('[data-header-user-menu]');
  userMenu.entries = [
    {type: 'heading', text: 'ليلى بدر'},
    {id: 'profile', text: 'الملف الشخصي', icon: 'person'},
    {id: 'settings', text: 'الإعدادات', icon: 'settings'},
    {type: 'separator'},
    {id: 'sign-out', text: 'تسجيل الخروج', icon: 'logout'},
  ];
  const openUser = () => userMenu.toggleFor(avatar, {align: 'end'});
  avatar.addEventListener('click', openUser);
  avatar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openUser(); }
  });
  userMenu.addEventListener('sf-menu-context-select', (event) => {
    result.textContent = `قائمة المستخدم: ${event.detail.id}.`;
  });
};

initialize();
