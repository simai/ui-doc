(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#cancelled-steps').items = [
    {label: '已接单', text: '11 月 12 日 10:14'},
    {label: '仓库已备货', text: '已取消：缺货', state: 'error'},
    {label: '已交给快递公司', state: 'skipped'},
    {label: '已签收', state: 'skipped'},
  ];
})();
