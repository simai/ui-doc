// 권한 거부를 재현하기 위해 이번 클릭에서 프레임의 클립보드와 대체 복사 경로를 모두 차단합니다. 클립보드 접근 권한이 없는 프레임과 같은 동작입니다.
const button = document.querySelector('sf-button-copy');
button.addEventListener('click', () => {
  const clipboard = navigator.clipboard;
  const writeText = clipboard?.writeText;
  const execCommand = document.execCommand;
  if (clipboard) clipboard.writeText = () => Promise.reject(new DOMException('Write permission denied.', 'NotAllowedError'));
  document.execCommand = () => false;
  setTimeout(() => {
    if (clipboard) delete clipboard.writeText;
    if (clipboard && clipboard.writeText !== writeText) clipboard.writeText = writeText;
    document.execCommand = execCommand;
  }, 1000);
}, true);

// 버튼은 키 값을 선택한 뒤 복사 단축키를 버튼 위에 표시합니다. 페이지는 클립보드 내용만 보여 줍니다.
button.addEventListener('sf-button-copy-copy-failed', (event) => {
  document.querySelector('[data-buffer]').textContent = `비어 있습니다. 브라우저가 복사를 허용하지 않았습니다 (${event.detail.code})`;
});
