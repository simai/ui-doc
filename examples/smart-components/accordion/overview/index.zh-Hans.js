document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-accordion').then(() => {
  SF.language.register('sf-accordion', 'zh-Hans', {
    "expandAll": "展开全部",
    "collapseAll": "收起全部"
  });
});
