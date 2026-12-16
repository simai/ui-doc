(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#request-steps').items = [
    {label: '已提交', text: '11 月 10 日'},
    {label: '主管已批准', text: '11 月 11 日'},
    {label: '人事部门', text: '审核中'},
    {label: '决定'},
  ];
})();
