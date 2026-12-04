document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-change').then(() => {
  SF.language.register('sf-change', 'zh-Hans', {
    "empty-text": "空",
    "change-text": "原为{before}，现为{after}",
    "label-separator": "：",
    "show-text": "显示变更",
    "hide-text": "隐藏变更",
    "before-text": "变更前",
    "after-text": "变更后"
  });
});
