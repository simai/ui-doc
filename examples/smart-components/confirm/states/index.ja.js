// 実際に応答ボタンを押したときと同じ待機状態で、押したボタンにスピナーが現れます。例が代わりに「削除」を選び、応答を処理するホストがないため待機が続きます。
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const confirm = document.querySelector('sf-confirm[data-specimen="pending"]');
  if (!confirm || confirm.dataset.exampleReady === 'true') return;
  confirm.dataset.exampleReady = 'true';
  confirm.confirm();
};

initialize();
