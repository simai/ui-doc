document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-reference-link').then(() => {
  SF.language.register('sf-reference-link', 'zh-Hans', {
    "new-tab-text": "（在新标签页中打开）",
    "copy-label": "复制链接",
    "missing-text": "已删除",
    "forbidden-text": "无权访问"
  });
});
