(async () => {
  const L = ['已接单', '仓库已备货', '已交给快递公司', '已签收'];
  const states = {
    packed: {current: 1, items: [{label: L[0], text: '11 月 12 日 10:14'}, {label: L[1], text: '今天 18:00 前'}, {label: L[2], text: '预计 11 月 15 日'}, {label: L[3]}]},
    shipping: {current: 2, items: [{label: L[0], text: '11 月 12 日 10:14'}, {label: L[1], text: '11 月 12 日 15:40'}, {label: L[2], text: '11 月 13 日 09:05 · 预计 11 月 15 日'}, {label: L[3]}]},
    late: {current: 2, notice: ['warning', '配送延迟至 11 月 17 日', '快递公司的仓库已满。快递员会在送达前一天致电。'],
      items: [{label: L[0], text: '11 月 12 日 10:14'}, {label: L[1], text: '11 月 12 日 15:40'}, {label: L[2], text: '预计 11 月 17 日', state: 'error'}, {label: L[3]}]},
    cancelled: {current: 1, notice: ['error', '订单已于 11 月 12 日取消', '“陶制茶壶”已缺货。款项将在 3 天内退回原卡。'],
      items: [{label: L[0], text: '11 月 12 日 10:14'}, {label: L[1], text: '已取消：缺货', state: 'error'}, {label: L[2], state: 'skipped'}, {label: L[3], state: 'skipped'}]},
    done: {current: 4, items: [{label: L[0], text: '11 月 12 日 10:14'}, {label: L[1], text: '11 月 12 日 15:40'}, {label: L[2], text: '11 月 13 日 09:05'}, {label: L[3], text: '11 月 15 日 14:20'}]},
  };
  const anna = {name: '林安', hue: 'teal'};
  const robot = {name: '系统', system: true};
  const history = [
    {id: 'h1', icon: 'local_shipping', actor: robot, time: '2026-11-13T09:05:00+08:00', title: '已将订单交给顺丰', text: '运单号 1234567890'},
    {id: 'h2', icon: 'chat_bubble', kind: 'comment', actor: anna, time: '2026-11-12T16:02:00+08:00', title: '添加了备注', text: '客户希望 18:00 后送达。'},
    {id: 'h3', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+08:00', title: '更改了状态', change: {label: '状态', before: '已接单', after: '已备货'}},
    {id: 'h4', icon: 'edit', actor: anna, time: '2026-11-12T12:10:00+08:00', title: '修改了地址', change: {label: '地址', before: '人民路 10 号', after: '人民路 12 号 4 室'}},
    {id: 'h5', icon: 'shopping_cart', actor: robot, time: '2026-11-12T10:14:00+08:00', title: '已接单', text: '¥507，银行卡支付'},
  ];
  await Promise.all(['sf-steps', 'sf-list-timeline', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const steps = document.querySelector('#order-steps');
  const notice = document.querySelector('#order-notice');
  const show = (name) => {
    const state = states[name];
    steps.items = state.items;
    steps.setAttribute('current', String(state.current));
    notice.replaceChildren();
    if (!state.notice) return;
    const alert = document.createElement('sf-alert');
    alert.setAttribute('status', state.notice[0]);
    alert.setAttribute('heading', state.notice[1]);
    alert.setAttribute('supporting-text', state.notice[2]);
    notice.append(alert);
  };
  document.querySelector('#order-history').items = history;
  document.querySelector('#order-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'shipping'));
  show('shipping');
})();
