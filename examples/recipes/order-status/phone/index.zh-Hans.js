(async () => {
  await Promise.all(['sf-steps', 'sf-list-timeline'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#phone-steps').items = [
    {label: '已接单', text: '11 月 12 日 10:14'},
    {label: '仓库已备货', text: '11 月 12 日 15:40'},
    {label: '已交给快递公司', text: '预计 11 月 15 日'},
    {label: '已签收'},
  ];
  const anna = {name: '林安', hue: 'teal'};
  document.querySelector('#phone-history').items = [
    {id: 'h1', icon: 'local_shipping', actor: {name: '系统', system: true}, time: '2026-11-13T09:05:00+08:00', title: '已将订单交给顺丰', text: '运单号 1234567890'},
    {id: 'h2', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+08:00', title: '更改了状态', change: {label: '状态', before: '已接单', after: '已备货'}},
  ];
})();
