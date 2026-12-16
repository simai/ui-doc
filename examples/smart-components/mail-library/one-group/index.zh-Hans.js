const initialize = async () => {
  await customElements.whenDefined('sf-mail-library');
  const library = document.getElementById('mail-library-one-group');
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
  library.groups = [{id: 'basics', title: '基础'}];
  library.items = [
    {type: 'heading', title: '标题', purpose: '邮件的核心信息', icon: 'title', group: 'basics'},
    {type: 'text', title: '正文', purpose: '一到两段文字', icon: 'notes', group: 'basics'},
  ];
};

initialize();
