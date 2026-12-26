document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-icon').then(() => {
  SF.language.register('sf-icon', 'zh-Hans', {
    "count": {
      "one": "{count} 条未读",
      "other": "{count} 条未读"
    },
    "dot": "新内容"
  });
});
