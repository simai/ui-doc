(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelectorAll('[data-demo="density-steps"]').forEach((steps) => {
    steps.items = [
      {label: '已接单', text: '11 月 12 日 10:14'},
      {label: '仓库已备货', text: '11 月 12 日 15:40'},
      {label: '已交给快递公司', text: '预计 11 月 15 日'},
      {label: '已签收'},
    ];
  });
})();
