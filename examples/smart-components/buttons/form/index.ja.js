// 送信ボタンの名前と値はフォームと一緒に送られます。onClick は要素を返します。処理中は loading にしてもボタン幅を維持します。
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  const form = document.querySelector('#buttons-form');
  const exporter = document.querySelector('#buttons-form-export');
  if (!form || !exporter || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // allow-forms のないサンドボックスでは submit が発生しないため、例ではボタンのクリックを受けてフォームの送信内容を表示します。通常のページでは submit を監視します。
  form.addEventListener('click', (event) => {
    const submitter = event.target.closest('button[type="submit"]');
    if (!submitter) return;
    event.preventDefault();
    const data = new FormData(form, submitter);
    docara.example.log('submit', `intent=${data.get('intent')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'フォームがクリアされました'));
  exporter.onClick(() => {
    if (exporter.hasAttribute('loading')) return;
    docara.example.log('click', 'エクスポートする — loading');
    exporter.setAttribute('loading', '');
    setTimeout(() => {
      exporter.removeAttribute('loading');
      docara.example.log('準備完了', 'loading 削除');
    }, 1500);
  });
};

initialize();
