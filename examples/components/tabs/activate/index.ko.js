const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tabs', () => {
  // 페이지의 다른 링크로 번호를 지정해 세 번째 탭을 엽니다.
  document.querySelector('#tabs-open-history').addEventListener('click', () => {
    SF.Tabs.activate(document.querySelector('#project-tabs'), 2);
  });
}));
