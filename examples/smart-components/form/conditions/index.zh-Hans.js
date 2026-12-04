const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  // 因条件而隐藏的字段不会提交。
  document.querySelector('#form-delivery').addEventListener('sf-form-submit', (event) => {
    console.log('提交：', event.detail.value);
  });
};

start();

// 示例框不能发送表单，浏览器也不会报告提交。这里由提交按钮把数据交给示例。
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('sf-form [type="submit"]');
  if (!button) return;
  event.preventDefault();
  button.form?.dispatchEvent(new Event('submit', {cancelable: true, bubbles: true}));
}, true);
