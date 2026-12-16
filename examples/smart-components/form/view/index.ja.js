const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-contact');
  // 「変更」をクリックするとフィールドが表示されます。送信がキャンセルされない場合、ビューに戻ります。
  form.addEventListener('sf-form-submit', (event) => {
    console.log('サーバーに保存する:', event.detail.value);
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
