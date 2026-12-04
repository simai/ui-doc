// 示例框架不能像整页一样滚动，因此用报告容器模拟页面的滚动位置和事件。
// 在实际网站中，Fab 会直接跟随页面滚动，无需这段适配代码。
const page = document.querySelector('#fab-example-page');
Object.defineProperty(window, 'scrollY', {get: () => page.scrollTop});
window.scrollTo = (options) => page.scrollTo(options);
page.addEventListener('scroll', () => window.dispatchEvent(new Event('scroll')));

// 页面滚动超过 200 像素时显示按钮，点击后返回顶部。
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Fab', (Fab) => {
  if (document.querySelector('.sf-fab')) return;
  const fab = new Fab({attrs: {'aria-label': '返回顶部'}});
  document.body.append(fab.render());
}));
