// 站点提供搜索结果。此示例使用内存中的小型列表模拟静态索引；实际站点可读取索引或请求 API。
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

const initialize = async () => {
  await customElements.whenDefined('sf-search');
  const search = document.querySelector('#search-overview');
  if (!search || search.dataset.exampleReady === 'true') return;
  search.dataset.exampleReady = 'true';
  search.provider = provider;
  const status = document.querySelector('#search-overview-status');
  search.addEventListener('sf-search-navigate', (event) => {
    // 本示例只显示选中的结果，不跳转页面。
    event.preventDefault();
    if (status) status.textContent = event.detail.action
      ? `已选择操作：${event.detail.action}。`
      : `已选择页面：${event.detail.href}。`;
  });
};

initialize();
