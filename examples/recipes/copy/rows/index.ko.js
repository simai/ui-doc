// ‘클립보드’는 복사된 내용을 표시합니다. 텍스트는 이벤트에서 전달합니다.
document.addEventListener('sf-button-copy-copied', (event) => {
  const buffer = document.querySelector('[data-buffer]');
  const code = document.createElement('code');
  code.textContent = event.detail.text;
  buffer.replaceChildren(code);
});
