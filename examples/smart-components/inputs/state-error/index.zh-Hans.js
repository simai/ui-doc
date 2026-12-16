// 页面负责设置和清除错误。输入有效地址并离开字段后会清除 invalid。
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const email = document.querySelector('sf-input[name="email"]');
  if (!email || email.dataset.exampleReady === 'true') return;
  email.dataset.exampleReady = 'true';
  email.addEventListener('change', () => {
    const valid = email.getInputElement().checkValidity();
    email.toggleAttribute('invalid', !valid);
    if (valid) email.removeAttribute('error-message');
    else email.setAttribute('error-message', '请输入完整邮箱地址，例如 lin@example.com');
    docara.example.log('change', {value: email.value, invalid: !valid});
  });
};

initialize();
