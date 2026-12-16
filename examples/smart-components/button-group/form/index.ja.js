// フォームには選択肢の name=value が渡ります。無効なグループは送信に含めず、リセットするとグループの初期値に戻ります。
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const form = document.querySelector('#button-group-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // 例のフレームは allow-forms のないサンドボックスなので submit は発生しません。ここでは送信ボタンを押すとフォームが送るはずの内容を表示します。実際のページでは submit を監視します。
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    const data = [...new FormData(form)].map(([key, value]) => `${key}=${value}`);
    docara.example.log('submit', data.join(', ') || '空です');
  });
  form.addEventListener('reset', () => {
    // グループ独自の reset ハンドラーが値を復元します。その後で値を読み取ります。
    setTimeout(() => {
      docara.example.log('reset', `period=${form.querySelector('[name="period"]').value}`);
    });
  });
};

initialize();
