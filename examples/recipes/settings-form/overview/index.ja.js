// 設定フォーム：項目はカード形式で表示され、回答は最後のカードの下に配置されます。保存は、最初に必須の項目をチェックし、空の項目がある場合はフォームを保持し、カーソルをそのフィールドに移動します。入力された項目がある場合は、画面の隅に保存の通知が表示されます。「キャンセル」は元の値を復元します。
const initialize = async () => {
  await Promise.all(['sf-input', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  const toasts = document.querySelector('#settings-toasts');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';

  name.addEventListener('input', () => {
    if (String(name.value ?? '').trim()) name.removeAttribute('invalid');
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) {
      name.setAttribute('invalid', '');
      name.focus();
      docara.example.log('invalid', {field: 'name'});
      return;
    }
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', '設定保存');
    toast.setAttribute('duration', '5000');
    toasts.append(toast);
    docara.example.log('submit', Object.fromEntries(new FormData(form)));
  });
  form.addEventListener('reset', () => {
    name.removeAttribute('invalid');
    docara.example.log('reset', {});
  });
};

initialize();
