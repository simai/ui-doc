const initialize = async () => {
  await customElements.whenDefined('sf-mail-structure');
  const structure = document.getElementById('mail-structure-settings');
  structure.lang = 'zh-Hans';
  SF.language.register('sf-mail-structure', structure.lang, {
    "actions-label": "块操作：{title}",
    "add-text": "添加块",
    "delete-text": "删除",
    "down-text": "下移",
    "duplicate-text": "创建副本",
    "empty-heading": "添加第一个块",
    "empty-text": "可以在块库中找到标题、文本、按钮、商品等内容块。",
    "list-label": "邮件",
    "pinned-text": "页眉和页脚已固定。只能更换样式，不能移动、删除或复制。",
    "replace-text": "更换样式…",
    "settings-text": "邮件设置",
    "up-text": "上移"
  });
  structure.rows = [
    {"id": "b1", "title": "页眉 · 标志", "icon": "image", "family": "header"},
    {"id": "b2", "title": "标题", "summary": "秋季通讯", "icon": "title"},
    {"id": "b3", "title": "文本", "summary": "你好！本期为你介绍…", "icon": "notes"},
    {"id": "b4", "title": "按钮", "summary": "查看详情", "icon": "smart_button"},
    {"id": "b5", "title": "页脚 · 简洁版", "icon": "view_agenda", "family": "footer"}
  ];
};

initialize();
