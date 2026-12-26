document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-gallery').then(() => {
  SF.language.register('sf-gallery', 'zh-Hans', {
    "heading": "图库",
    "open-picture": "打开第 {n} 张图片，共 {total} 张",
    "open-picture-named": "打开第 {n} 张图片，共 {total} 张：{alt}",
    "show-picture": "显示第 {n} 张图片",
    "show-picture-named": "显示第 {n} 张图片：{alt}",
    "pick-picture": "选择第 {n} 张图片",
    "pick-picture-named": "选择第 {n} 张图片：{alt}",
    "count": "{n} / {total}",
    "selection": "选择",
    "selected-count": "已选择 {count} 项",
    "clear-selection": "清除选择",
    "viewer-label": "查看器",
    "viewer-count": "{n} / {total}",
    "viewer-count-words": "第 {n} 张，共 {total} 张",
    "viewer-zoom-in": "放大",
    "viewer-zoom-out": "缩小",
    "viewer-close": "关闭",
    "viewer-previous": "上一张图片",
    "viewer-next": "下一张图片",
    "viewer-download": "下载{name}",
    "viewer-open-tab": "在新标签页中打开",
    "viewer-document": "文档"
  });
});

const initialize = async () => {
  await customElements.whenDefined('sf-gallery');
  const gallery = document.querySelector('#gallery-counter');
  const counter = document.querySelector('#gallery-counter-value');
  if (!gallery || gallery.dataset.exampleReady === 'true') return;
  gallery.dataset.exampleReady = 'true';

  // 从 change 事件中读取当前位置和图片总数。
  gallery.addEventListener('change', (event) => {
    counter.textContent = `${event.detail.current} / ${event.detail.total}`;
  });
  document.querySelector('#gallery-counter-open').addEventListener('click', () => gallery.open(3));
};

initialize();
