// ‘클립보드’는 버튼을 눌러 복사한 내용을 보여 줍니다. 실제 명령어만 복사되고 줄 번호는 제외됩니다.
document.addEventListener('sf-button-copy-copied', (event) => {
  const text = document.createElement('pre');
  text.className = 'm-0';
  text.textContent = event.detail.text;
  document.querySelector('[data-buffer]').replaceChildren(text);
});
