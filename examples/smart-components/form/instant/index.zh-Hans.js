const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  // apply="instant" 表示每次更改都立即生效，每个字段分别触发事件。
  document.querySelector('#form-block').addEventListener('sf-form-change', (event) => {
    console.log(`字段 ${event.detail.key}：`, event.detail.value);
  });
};

start();
