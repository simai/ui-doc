// 消息留在原位，由页面执行操作。本例将关闭状态保存在内存中；实际站点可按用户保存该状态。
const dismissed = new Set();
const saveDismissed = (key) => dismissed.add(key);

const initialize = async () => {
  await customElements.whenDefined('sf-alert');
  const alert = document.querySelector('#alert-actions');
  const state = document.querySelector('#alert-actions-state');
  if (!alert || alert.dataset.exampleReady === 'true') return;
  alert.dataset.exampleReady = 'true';

  const openAddressForm = () => { state.textContent = '实际页面会打开地址表单。'; };
  alert.onAction((action) => {
    if (action === 'edit-address') openAddressForm();
  });
  alert.onClose(() => {
    saveDismissed('delivery-warning');
    state.textContent = `消息已关闭，已记录：${[...dismissed].join('、')}`;
  });
};

initialize();
