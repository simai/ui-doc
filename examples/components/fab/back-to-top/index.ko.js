// 문서 프레임은 페이지처럼 스크롤할 수 없어 이 예제에서만
// 보고서 영역을 스크롤 대상으로 사용합니다. 창의 스크롤 위치와
// 스크롤 동작, 이벤트를 이 블록에서 가져옵니다. 실제 사이트에서는
// FAB가 페이지 스크롤을 추적하므로 이 처리가 필요 없습니다.
const page = document.querySelector('#fab-example-page');
Object.defineProperty(window, 'scrollY', {get: () => page.scrollTop});
window.scrollTo = (options) => page.scrollTo(options);
page.addEventListener('scroll', () => window.dispatchEvent(new Event('scroll')));

// 200px 스크롤하면 버튼이 나타나고 누르면 맨 위로 이동합니다.
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Fab', (Fab) => {
  if (document.querySelector('.sf-fab')) return;
  const fab = new Fab({attrs: {'aria-label': '맨 위로'}});
  document.body.append(fab.render());
}));
