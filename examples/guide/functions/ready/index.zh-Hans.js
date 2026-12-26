const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// 加载时等待 SF.ready 返回的 Promise，点击时以函数形式再次调用。
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  log('await SF.ready', {Loader: typeof SF.Loader, create: typeof SF.create, whenDefined: typeof SF.whenDefined});
  document.getElementById('ready-again').addEventListener('click', () => {
    let calledAt = '稍后';
    SF.ready(() => { calledAt = '立即'; });
    log('SF.ready(fn)', {调用时间: calledAt});
  });
};

start();
