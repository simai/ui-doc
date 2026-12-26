(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#request-steps').items = [
    {label: '提出', text: '11月10日'},
    {label: '上長承認済み', text: '11月11日'},
    {label: '人事部', text: '審査中'},
    {label: '決裁'},
  ];
})();
