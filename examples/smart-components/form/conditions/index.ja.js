const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  // 条件が隠れているフィールドは送信されません。
  document.querySelector('#form-delivery').addEventListener('sf-form-submit', (event) => {
    console.log('送信する:', event.detail.value);
  });
};

start();

// ドキュメントの埋め込みフレームではフォームの送信が制限されます。この例ではボタン操作をフォームに渡します。通常のサイトではこの処理は不要です。
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('sf-form [type="submit"]');
  if (!button) return;
  event.preventDefault();
  button.form?.dispatchEvent(new Event('submit', {cancelable: true, bubbles: true}));
}, true);
