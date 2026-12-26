const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.longPress 处理长按和轻点：长按打开菜单，轻点打开卡片；长按后产生的点击会被忽略。
const start = async () => {
  await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const card = document.getElementById('long-press-card');
  const status = document.getElementById('long-press-status');
  const watch = window.SF.longPress.watch(card, {
    press: () => {
      status.textContent = '长按：已打开“⋯”菜单。';
      log('press', {ms: window.SF.longPress.ms});
    },
  });
  card.addEventListener('click', () => {
    if (watch.swallowed()) {
      log('click', 'swallowed');
      return;
    }
    status.textContent = '轻点：已打开卡片。';
    log('click', 'open');
  });
};

start();
