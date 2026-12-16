// 字段只报告验证码是否完整。页面负责验证，出错时标记字段无效，再次编辑时清除错误。
const initializeVerifyExample = async () => {
  await customElements.whenDefined('sf-input-code');
  const code = document.getElementById('verify-code');
  const status = document.getElementById('verify-status');
  if (!code || code.dataset.exampleReady === 'true') return;
  code.dataset.exampleReady = 'true';
  code.addEventListener('input', () => {
    if (code.hasAttribute('invalid')) {
      code.removeAttribute('invalid');
      code.removeAttribute('error-message');
    }
  });
  code.addEventListener('sf-input-code-completed', (event) => {
    status.textContent = '正在验证…';
    setTimeout(() => {
      const ok = event.detail.value === '246810';
      code.toggleAttribute('invalid', !ok);
      if (ok) {
        code.removeAttribute('error-message');
        status.textContent = '验证码正确，已登录。';
      } else {
        code.setAttribute('error-message', '验证码错误，请核对短信后重新输入。');
        status.textContent = '验证码错误。';
      }
    }, 600);
  });
};

initializeVerifyExample();
