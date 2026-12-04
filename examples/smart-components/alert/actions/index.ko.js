// 페이지가 작업을 처리하고 닫기 선택을 메모리에 보관합니다. 실제 사이트에서는 사용자별로 저장하세요.
const dismissed = new Set();
const saveDismissed = (key) => dismissed.add(key);

const initialize = async () => {
  await customElements.whenDefined('sf-alert');
  const alert = document.querySelector('#alert-actions');
  const state = document.querySelector('#alert-actions-state');
  if (!alert || alert.dataset.exampleReady === 'true') return;
  alert.dataset.exampleReady = 'true';

  const openAddressForm = () => { state.textContent = '실제 페이지에서는 주소 양식이 열립니다.'; };
  alert.onAction((action) => {
    if (action === 'edit-address') openAddressForm();
  });
  alert.onClose(() => {
    saveDismissed('delivery-warning');
    state.textContent = `알림을 닫고 선택을 저장했습니다: ${[...dismissed].join(', ')}`;
  });
};

initialize();
