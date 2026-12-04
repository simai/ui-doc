// 取消、Escape、关闭按钮和背景遮罩都会取消并关闭对话框。点击“删除菜单”后由页面关闭窗口并应用删除操作。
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
