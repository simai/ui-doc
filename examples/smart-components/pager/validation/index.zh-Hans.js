// 由页面决定是否允许离开当前记录：有未保存的更改时取消请求。
const initialize = async () => {
  await customElements.whenDefined('sf-pager');
  const pager = document.querySelector('#pager-validation');
  if (!pager || pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.items = [{id: '1040', title: '申请 1040'}, {id: '1041', title: '申请 1041'}, {id: '1042', title: '申请 1042'}, {id: '1043', title: '申请 1043'}];
  const dirty = document.querySelector('#pager-validation-dirty');
  const status = document.querySelector('#pager-validation-status');
  pager.addEventListener('sf-pager-navigate', (event) => {
    if (dirty.checked) {
      event.preventDefault();
      status.textContent = '请先保存申请的更改。';
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `已打开${detail.item?.title ?? '申请'}.`;
  });
};

initialize();
