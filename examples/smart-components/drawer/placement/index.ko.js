// 각 버튼은 open()으로 해당 패널을 엽니다. 스크립트로 연 패널의 닫기 버튼은 헤더 끝에 있습니다. 행 가장자리의 aria-controls 토글로 열면 닫기 버튼이 토글과 같은 축에 놓입니다.
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer']);
  for (const button of document.querySelectorAll('[data-side-panel]')) {
    const drawer = document.getElementById(button.dataset.sidePanel);
    button.addEventListener('click', () => {
      for (const other of document.querySelectorAll('sf-drawer[open]')) if (other !== drawer) other.close();
      drawer.toggle();
    });
  }
};

start();
