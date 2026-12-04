document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-slider').then(() => {
  SF.language.register('sf-slider', 'zh-Hans', {
    "next": "下一张",
    "previous": "上一张",
    "label": "幻灯片",
    "carousel": "轮播",
    "slide": "幻灯片",
    "position": "第 {n} 张，共 {count} 张",
    "pause": "停止轮播",
    "play": "开始轮播"
  });
});
