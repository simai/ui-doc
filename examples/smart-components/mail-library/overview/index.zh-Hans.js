const initialize = async () => {
  await customElements.whenDefined('sf-mail-library');
  const library = document.getElementById('mail-library-overview');
  library.lang = 'zh-Hans';
  SF.language.register('sf-mail-library', library.lang, {
    "add-text": "添加",
    "all-text": "全部",
    "category-label": "类别",
    "change-variant-text": "更换样式：",
    "current-text": "邮件当前使用的样式",
    "nothing-found-heading": "未找到块",
    "nothing-found-text": "请换个关键词，可以按块的名称或用途搜索。",
    "search-label": "查找块"
  });
  const status = document.getElementById('mail-library-overview-status');
  const header = {family: 'header', title: '页眉', current: 'header-logo', items: [
    {type: 'header-logo', title: '标志', purpose: '居中显示标志', icon: 'image'},
    {type: 'header-band', title: '横幅', purpose: '带标志的彩色横幅', icon: 'view_carousel'},
  ]};
  library.groups = [{id: 'basics', title: '基础'}, {id: 'commerce', title: '商品'}];
  library.items = [
    {type: 'heading', title: '标题', purpose: '邮件的核心信息', icon: 'title', group: 'basics'},
    {type: 'text', title: '正文', purpose: '一到两段文字', icon: 'notes', group: 'basics'},
    {type: 'price', title: '价格', purpose: '现价与原价', icon: 'sell', group: 'commerce'},
  ];
  library.places = [header];
  library.addEventListener('sf-mail-library-add', (event) => {
    status.textContent = `已添加块：${library.items.find((item) => item.type === event.detail.type).title}`;
  });
  library.addEventListener('sf-mail-library-replace', (event) => {
    library.places = [{...header, current: event.detail.type}];
    status.textContent = `页眉：${header.items.find((item) => item.type === event.detail.type).title}`;
  });
};

initialize();
