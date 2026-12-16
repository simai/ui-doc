// 入力欄はコードが必要な桁数に達したことだけを通知し、正しいかどうかは実際のアプリと同様にページ側で確認します。誤ったコードでは欄を無効な値としてマークし、編集を再開するとそのマークを消します。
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
    status.textContent = 'コードを確認しています…';
    setTimeout(() => {
      const ok = event.detail.value === '246810';
      code.toggleAttribute('invalid', !ok);
      if (ok) {
        code.removeAttribute('error-message');
        status.textContent = 'コードを確認し、ログインしました。';
      } else {
        code.setAttribute('error-message', 'コードが違います。メッセージを確認して、もう一度入力してください。');
        status.textContent = 'コードを確認できませんでした。';
      }
    }, 600);
  });
};

initializeVerifyExample();
