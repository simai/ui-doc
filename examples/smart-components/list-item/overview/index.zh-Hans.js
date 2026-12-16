document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-dropdown').then(() => {
  SF.language.register('sf-dropdown', 'zh-Hans', {
    "search": "搜索",
    "empty": "未选择",
    "value-missing": "请选择一项",
    "help": "详细了解：{label}",
    "nothing-found": "没有匹配结果"
  });
});
