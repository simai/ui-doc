const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions']);
  const bar = document.querySelector('#bulk-all');
  const said = document.querySelector('#bulk-all-said');

  // scope には操作の対象として、画面上の行か、フィルター条件に一致する全項目かを指定します。
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id, scope, count} = event.detail;
    const scopeLabel = scope === 'all' ? '絞り込み条件に一致するすべての注文' : 'このページで選択した注文';
    const actionLabel = id === 'remind' ? '支払いのリマインダーを送信' : '注文をキャンセル';
    said.textContent = `${scopeLabel}（${count} 件）：「${actionLabel}」を実行しました。`;
    bar.result({id, ok: count, failed: []});
  });
  bar.addEventListener('sf-bulk-actions-clear', () => {
    bar.count = 12; // この例ではページの行を選択したままにします
  });
};

start();
