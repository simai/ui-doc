const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-button');
  const saved = document.querySelector('#form-button-saved');

  // 点击“保存”时所有字段已通过检查，value 包含要提交的表单值。
  form.addEventListener('sf-form-submit', (event) => {
    saved.textContent = `已保存：${JSON.stringify(event.detail.value)}`;
  });
  form.addEventListener('sf-form-invalid', (event) => {
    saved.textContent = `请更正以下字段：${event.detail.fields.join('、')}。`;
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
