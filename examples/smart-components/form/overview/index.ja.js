const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-button');
  const saved = document.querySelector('#form-button-saved');

  // 「保存」を実行した結果、すべてのフィールドが正しく値を持っていた: 値はフォームが送信する内容と一致しています。
  form.addEventListener('sf-form-submit', (event) => {
    saved.textContent = `保存しました： ${JSON.stringify(event.detail.value)}`;
  });
  form.addEventListener('sf-form-invalid', (event) => {
    saved.textContent = `修正が必要な項目： ${event.detail.fields.join(', ')}.`;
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
