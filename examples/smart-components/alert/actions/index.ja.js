// メッセージはその場に残り、操作を実行するのはページです。この例は閉じた状態をメモリに記録します。サイトでは利用者ごとに保存できます。
const dismissed = new Set();
const saveDismissed = (key) => dismissed.add(key);

const initialize = async () => {
  await customElements.whenDefined('sf-alert');
  const alert = document.querySelector('#alert-actions');
  const state = document.querySelector('#alert-actions-state');
  if (!alert || alert.dataset.exampleReady === 'true') return;
  alert.dataset.exampleReady = 'true';

  const openAddressForm = () => { state.textContent = 'ページは住所フォームを表示します。'; };
  alert.onAction((action) => {
    if (action === 'edit-address') openAddressForm();
  });
  alert.onClose(() => {
    saveDismissed('delivery-warning');
    state.textContent = `メッセージは閉じられています；記憶されています: ${[...dismissed].join(', ')}`;
  });
};

initialize();
