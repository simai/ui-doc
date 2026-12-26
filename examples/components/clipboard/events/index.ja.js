const result = document.querySelector('#clipboard-events-result');

// ボタンが結果を通知し、ページ側が後続処理を決めます。
document.addEventListener('sf:copy-success', (event) => {
  result.textContent = `コピーしました：${event.detail.text}`;
});
document.addEventListener('sf:copy-error', (event) => {
  result.textContent = `コピーできませんでした。エラーコード：${event.detail.code}`;
});
