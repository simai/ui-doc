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

const initialize = async () => {
  await customElements.whenDefined('sf-slider');
  const slider = document.querySelector('#slider-from-code');
  const counter = document.querySelector('#slider-from-code-counter');
  if (!slider || slider.dataset.exampleReady === 'true') return;
  slider.dataset.exampleReady = 'true';

  slider.addEventListener('change', (event) => {
    counter.textContent = `${event.detail.realIndex + 1} / 3`;
  });
  document.querySelector('#slider-from-code-next').addEventListener('click', () => slider.slideNext());
  document.querySelector('#slider-from-code-prev').addEventListener('click', () => slider.slidePrev());
};

initialize();
