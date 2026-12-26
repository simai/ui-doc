// 각 버튼은 같은 방향에서 패널을 열어 네 가지 너비를 비교할 수 있습니다. 예제의 너비는 데스크톱 기준 1280px입니다. 44rem보다 좁은 프레임에서는 휴대전화처럼 모든 패널이 화면을 가득 채우므로 네 가지 크기가 같아 보입니다.
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer']);
  for (const button of document.querySelectorAll('[data-size-panel]')) {
    const drawer = document.getElementById(button.dataset.sizePanel);
    button.addEventListener('click', () => {
      // 한 번에 하나만 엽니다. 먼저 열려 있던 패널을 닫습니다.
      for (const other of document.querySelectorAll('sf-drawer[open]')) if (other !== drawer) other.close();
      drawer.toggle();
    });
  }
};

start();
