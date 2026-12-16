// ピッカーはフォームフィールドです。送信すると、その名前とともにコードが送信され、リセットすると元の値に戻ります。この例では、フォームをページ上に保ち、送信される内容をリストアップしています。

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const form = document.querySelector('#language-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // 例のフレームは allow-forms のないサンドボックスなので submit は発生しません。ここでは送信ボタンを押すとフォームが送るはずの内容を表示します。実際のページでは submit を監視します。
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `language=${new FormData(form).get('language')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', '再度の値 de'));
};

initialize();
