const result = document.querySelector('#verification-complete-result');

// 页面负责验证验证码；组件只报告是否已输入完整。
const checkCode = (value) => {
  result.textContent = value === '123456'
    ? `验证码 ${value} 已通过验证。`
    : `验证码 ${value} 错误，请核对短信。`;
};

document.addEventListener('verification:complete', (event) => {
  checkCode(event.detail.value);
});
