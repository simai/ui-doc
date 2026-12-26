document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-include').then(() => {
  SF.language.register('sf-include', 'zh-Hans', {
    "failed": "无法加载此页面区块。",
    "offline": "网络已断开。连接恢复后会自动加载。",
    "retry": "重试"
  });
});
