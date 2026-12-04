// ページはエラーを設定し、それを削除します。「保存」ボタンを押すと状態が表示され、選択すると削除されます。ページはボタンの押下時に自ら確認します。これはフォームの送信ハンドラが行う処理です。
const initialize = async () => {
  await customElements.whenDefined('sf-dropdown');
  const status = document.querySelector('sf-dropdown[name="status"]');
  // sf-button は data-* 属性を自身のボタンに渡しますので、どちらのボタンからも属性が読み取られます。
  const save = document.querySelector('[data-save]');
  if (!status || !save || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';
  save.addEventListener('click', () => {
    const empty = !status.value;
    status.setError({message: empty ? '申請のステータスを選択してください' : ''});
    docara.example.log('save', {value: status.value, invalid: empty});
  });
  status.addEventListener('change', () => {
    if (status.value) status.setError({message: ''});
    docara.example.log('change', {value: status.value});
  });
};

initialize();
