// 클립보드에는 필드에서 보이는 일부만이 아닌 전체 값이 들어갑니다.
document.addEventListener('sf-button-copy-copied', (event) => {
  const code = document.createElement('code');
  code.textContent = event.detail.text;
  document.querySelector('[data-buffer]').replaceChildren(code);
});
