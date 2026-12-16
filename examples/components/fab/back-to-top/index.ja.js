// ドキュメントの枠はページとしてスクロールできないため、この例ではレポートの領域がページの役割を担います。スクロール位置、操作、イベントもこの領域から取得します。通常のサイトでは Fab がページを追従するため、この処理は不要です。
const page = document.querySelector('#fab-example-page');
Object.defineProperty(window, 'scrollY', {get: () => page.scrollTop});
window.scrollTo = (options) => page.scrollTo(options);
page.addEventListener('scroll', () => window.dispatchEvent(new Event('scroll')));

// 200 px スクロールするとボタンが現れ、押すと先頭に戻ります。
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Fab', (Fab) => {
  if (document.querySelector('.sf-fab')) return;
  const fab = new Fab({attrs: {'aria-label': 'ページの先頭へ'}});
  document.body.append(fab.render());
}));
