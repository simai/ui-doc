// 確認ダイアログでは、「キャンセル」、Escape、×、背景のクリックが「いいえ」に相当し、ダイアログを閉じます。「メニューを削除」の場合はページ側が閉じます。開き直すと再度確認されます。
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const confirm = document.querySelector('#confirm-window');
  const modal = document.querySelector('sf-modal[modal-id="confirm-window-menu"]');
  if (!confirm || confirm.dataset.exampleReady === 'true') return;
  confirm.dataset.exampleReady = 'true';
  confirm.addEventListener('sf-confirm-answer', (event) => {
    docara.example.log('sf-confirm-answer', event.detail);
    if (!event.detail.accepted) return;
    modal?.close?.();
    confirm.setAttribute('state', 'open');
  });
};

initialize();
