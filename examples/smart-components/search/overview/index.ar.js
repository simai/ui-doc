// النتائج تأتي من الموقع. يجيب هذا المزود من قائمة صغيرة في الذاكرة ، كما يفعل الفهرس الثابت ؛ موقع حقيقي يجلب فهرسه أو API.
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

const initialize = async () => {
  await customElements.whenDefined('sf-search');
  const search = document.querySelector('#search-overview');
  if (!search || search.dataset.exampleReady === 'true') return;
  search.dataset.exampleReady = 'true';
  search.provider = provider;
  const status = document.querySelector('#search-overview-status');
  search.addEventListener('sf-search-navigate', (event) => {
    // يبقى المثال في هذه الصفحة: فهو يبلغ عن الاختيار بدلاً من متابعته.
    event.preventDefault();
    if (status) status.textContent = event.detail.action
      ? `الإجراء المحدد: ${event.detail.action}.`
      : `الصفحة المختارة: ${event.detail.href}.`;
  });
};

initialize();
