// ページは、ユーザーが記録を離れるかどうかを判断します。記録に未保存の編集があるときは、要求をキャンセルします。
const initialize = async () => {
  await customElements.whenDefined('sf-pager');
  const pager = document.querySelector('#pager-validation');
  if (!pager || pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.items = [{id: '1040', title: '申請 № 1040'}, {id: '1041', title: '申請 № 1041'}, {id: '1042', title: '申請 № 1042'}, {id: '1043', title: '申請 № 1043'}];
  const dirty = document.querySelector('#pager-validation-dirty');
  const status = document.querySelector('#pager-validation-status');
  pager.addEventListener('sf-pager-navigate', (event) => {
    if (dirty.checked) {
      event.preventDefault();
      status.textContent = 'まず、チケットの修正を保存してください。';
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `開かれています ${detail.item?.title ?? '件の申請'}.`;
  });
};

initialize();
