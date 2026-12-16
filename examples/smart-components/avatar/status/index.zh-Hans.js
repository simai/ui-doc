document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-avatar').then(() => {
  SF.language.register('sf-avatar', 'zh-Hans', {
    "aria-label": "头像",
    "status-online": "在线",
    "status-away": "离开",
    "status-offline": "离线"
  });
});
