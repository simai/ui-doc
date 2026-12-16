customElements.whenDefined('sf-modal').then(() => {
  document.documentElement.lang = 'zh-Hans';
  SF.language.register('sf-modal', 'zh-Hans', {
    "close": "关闭",
    "discard": "放弃更改",
    "discard-heading": "要放弃更改并关闭吗？",
    "frame-failed": "无法加载内嵌页面",
    "keep-editing": "继续编辑",
    "load-failed": "无法加载内容",
    "loading": "正在加载…",
    "minimize": "最小化",
    "title": "对话框"
  });
});
