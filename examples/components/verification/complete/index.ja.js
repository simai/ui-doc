const result = document.querySelector('#verification-complete-result');

// ページがコードを検証します。コンポーネントが通知するのは、全桁の入力が完了したことだけです。
const checkCode = (value) => {
  result.textContent = value === '123456'
    ? `コード ${value} を確認しました。`
    : `コード ${value} が一致しません。受信したメッセージをご確認ください。`;
};

document.addEventListener('verification:complete', (event) => {
  checkCode(event.detail.value);
});
