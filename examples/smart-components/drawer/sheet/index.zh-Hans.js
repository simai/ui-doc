customElements.whenDefined('sf-drawer').then(() => {
  document.documentElement.lang = 'zh-Hans';
  SF.language.register('sf-drawer', 'zh-Hans', {
    "close-label": "关闭面板",
    "handle-label": "调整面板大小",
    "back-label": "返回"
  });
});
