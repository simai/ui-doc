const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  const element = document.querySelector('#workspace-script');
  const workspace = SF.workspace(element);
  const state = document.querySelector('#workspace-state');
  const show = () => {
    state.textContent = `화면: ${workspace.view === 'list' ? '목록' : '대화'}, 패널: ${workspace.panelOpen ? '열림' : '닫힘'}, 배치: ${{narrow: '좁은 화면', split: '분할', wide: '넓은 화면'}[workspace.layout]}`;
  };

  document.querySelector('#workspace-list').addEventListener('click', () => workspace.show('list'));
  document.querySelector('#workspace-main').addEventListener('click', () => workspace.show('main'));
  document.querySelector('#workspace-panel').addEventListener('click', () => workspace.panel());

  // 메서드 호출, 속성 변경, 뒤로 가기 모두 같은 이벤트를 발생시킵니다.
  element.addEventListener('sf-workspace-view', show);
  element.addEventListener('sf-workspace-panel', show);
  new ResizeObserver(show).observe(element);
  show();
};

start();
