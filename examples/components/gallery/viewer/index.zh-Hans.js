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

const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const items = [
  {src: 'assets/place-01-16x9-label.svg', alt: '阳光照耀着山谷间的丘陵', caption: '地块规划图'},
  {src: 'assets/place-02-16x9-label.svg', alt: '山脚下的城市', caption: '建筑立面'},
  {src: 'assets/place-03-16x9-label.svg', alt: '群山间的湖泊', caption: '湖景'},
];

const start = async () => {
  const SF = await sfReady();
  const state = document.querySelector('#gallery-viewer-state');
  document.querySelector('#gallery-viewer-files').addEventListener('click', async (event) => {
    const link = event.target.closest('a[data-index]');
    if (!link) return;
    event.preventDefault();
    // 图库提供查看器脚本，先请求加载图库。
    await SF.Loader.ensure(['sf-gallery']);
    const viewer = SF.Gallery.view(items, {start: Number(link.dataset.index), opener: link});
    state.textContent = `已打开预览：${viewer.current} / ${viewer.total}`;
  });
};

start();
