const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// 짧은 터치와 길게 누르기를 구분하고, 같은 메뉴 동작을 버튼으로도 제공합니다.
const start = async () => {
  await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const card = document.getElementById('long-press-card');
  const status = document.getElementById('long-press-status');
  const requestMenu = (source) => {
    status.textContent = '주문 1042의 메뉴를 요청했습니다.';
    log('menu', {source});
  };
  const watch = window.SF.longPress.watch(card, {
    press: () => requestMenu('longPress'),
  });
  document.getElementById('long-press-more').addEventListener('click', () => requestMenu('button'));
  card.addEventListener('click', () => {
    if (watch.swallowed()) {
      log('click', 'swallowed');
      return;
    }
    status.textContent = '주문 1042 열기를 요청했습니다.';
    log('click', 'open');
  });
};

start();
