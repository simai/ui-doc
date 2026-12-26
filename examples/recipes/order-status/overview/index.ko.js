(async () => {
  const L = ['주문 접수', '포장 완료', '배송사에 인계', '수령 완료'];
  const states = {
    packed: {current: 1, items: [{label: L[0], text: '11월 12일, 10:14'}, {label: L[1], text: '오늘 18:00까지'}, {label: L[2], text: '11월 15일 예정'}, {label: L[3]}]},
    shipping: {current: 2, items: [{label: L[0], text: '11월 12일, 10:14'}, {label: L[1], text: '11월 12일, 15:40'}, {label: L[2], text: '11월 13일, 09:05 · 11월 15일 예정'}, {label: L[3]}]},
    late: {current: 2, notice: ['warning', '배송이 11월 17일로 연기되었습니다', '배송사 창고가 가득 찼습니다. 배송 전날 배달원이 연락드립니다.'],
      items: [{label: L[0], text: '11월 12일, 10:14'}, {label: L[1], text: '11월 12일, 15:40'}, {label: L[2], text: '11월 17일 예정', state: 'error'}, {label: L[3]}]},
    cancelled: {current: 1, notice: ['error', '11월 12일 주문 취소', '도자기 주전자가 품절되었습니다. 카드 결제 금액은 3일 이내에 환불됩니다.'],
      items: [{label: L[0], text: '11월 12일, 10:14'}, {label: L[1], text: '재고 부족으로 취소', state: 'error'}, {label: L[2], state: 'skipped'}, {label: L[3], state: 'skipped'}]},
    done: {current: 4, items: [{label: L[0], text: '11월 12일, 10:14'}, {label: L[1], text: '11월 12일, 15:40'}, {label: L[2], text: '11월 13일, 09:05'}, {label: L[3], text: '11월 15일, 14:20'}]},
  };
  const anna = {name: '안나 코토바', hue: 'teal'};
  const robot = {name: '로봇', system: true};
  const history = [
    {id: 'h1', icon: 'local_shipping', actor: robot, time: '2026-11-13T09:05:00+03:00', title: '주문을 SDA에 전달했습니다.', text: '트랙 1 234 567 890'},
    {id: 'h2', icon: 'chat_bubble', kind: 'comment', actor: anna, time: '2026-11-12T16:02:00+03:00', title: '댓글 남기기', text: '고객이 배달 후에 주문 18:00.'},
    {id: 'h3', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: '상태 변경', change: {label: '상태', before: '접수', after: '포장 완료'}},
    {id: 'h4', icon: 'edit', actor: anna, time: '2026-11-12T12:10:00+03:00', title: '주소 변경', change: {label: '주소', before: '덮개, 10', after: '덮개, 12, 호. 4'}},
    {id: 'h5', icon: 'shopping_cart', actor: robot, time: '2026-11-12T10:14:00+03:00', title: '주문을 받았습니다.', text: '5,070 RUB, 카드 지불'},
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
