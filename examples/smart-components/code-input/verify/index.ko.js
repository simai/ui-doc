// 필드는 코드가 완성되었다는 사실만 알립니다. 페이지에서 코드의 유효성을 검사합니다.
// 코드가 틀리면 오류 상태를 설정하고 다음 입력에서 이를 해제합니다.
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
    status.textContent = '코드를 확인하는 중…';
    setTimeout(() => {
      const ok = event.detail.value === '246810';
      code.toggleAttribute('invalid', !ok);
      if (ok) {
        code.removeAttribute('error-message');
        status.textContent = '코드가 일치합니다. 로그인했습니다.';
      } else {
        code.setAttribute('error-message', '코드가 일치하지 않습니다. 메시지를 확인하고 다시 입력하세요.');
        status.textContent = '코드가 일치하지 않습니다.';
      }
    }, 600);
  });
};

initializeVerifyExample();
