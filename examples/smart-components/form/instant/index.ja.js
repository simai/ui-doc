const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  // apply="instant": すべての変更は即座に反映され、各フィールドごとに1イベントです。
  document.querySelector('#form-block').addEventListener('sf-form-change', (event) => {
    console.log(`フィールド ${event.detail.key}:`, event.detail.value);
  });
};

start();
