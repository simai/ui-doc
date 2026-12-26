(async () => {
  const L = ['تم استلام الطلب', 'جُهّز في المستودع', 'سُلّم إلى شركة الشحن', 'تم الاستلام'];
  const states = {
    packed: {current: 1, items: [{label: L[0], text: '12 نوفمبر, 10:14'}, {label: L[1], text: 'اليوم قبل 18:00'}, {label: L[2], text: 'متوقع 15 نوفمبر'}, {label: L[3]}]},
    shipping: {current: 2, items: [{label: L[0], text: '12 نوفمبر, 10:14'}, {label: L[1], text: '12 نوفمبر, 15:40'}, {label: L[2], text: '13 نوفمبر, 09:05 · متوقع 15 نوفمبر'}, {label: L[3]}]},
    late: {current: 2, notice: ['warning', 'تأجّل التوصيل إلى 17 نوفمبر', 'مستودع شركة الشحن ممتلئ. سيتصل المندوب في اليوم السابق للتسليم.'],
      items: [{label: L[0], text: '12 نوفمبر, 10:14'}, {label: L[1], text: '12 نوفمبر, 15:40'}, {label: L[2], text: 'متوقع 17 نوفمبر', state: 'error'}, {label: L[3]}]},
    cancelled: {current: 1, notice: ['error', 'أُلغي الطلب 12 نوفمبر', 'نفد «إبريق الشاي الفخاري» من المستودع. سيعاد المبلغ إلى بطاقتك خلال 3 أيام.'],
      items: [{label: L[0], text: '12 نوفمبر, 10:14'}, {label: L[1], text: 'أُلغي لعدم توفر المنتج', state: 'error'}, {label: L[2], state: 'skipped'}, {label: L[3], state: 'skipped'}]},
    done: {current: 4, items: [{label: L[0], text: '12 نوفمبر, 10:14'}, {label: L[1], text: '12 نوفمبر, 15:40'}, {label: L[2], text: '13 نوفمبر, 09:05'}, {label: L[3], text: '15 نوفمبر, 14:20'}]},
  };
  const anna = {name: 'ليلى منصور', hue: 'teal'};
  const robot = {name: 'النظام الآلي', system: true};
  const history = [
    {id: 'h1', icon: 'local_shipping', actor: robot, time: '2026-11-13T09:05:00+03:00', title: 'سلّم الطلب إلى شركة الشحن', text: 'رقم التتبع 1 234 567 890'},
    {id: 'h2', icon: 'chat_bubble', kind: 'comment', actor: anna, time: '2026-11-12T16:02:00+03:00', title: 'أضافت تعليقًا', text: 'يطلب العميل التوصيل بعد 18:00.'},
    {id: 'h3', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'غيّرت الحالة', change: {label: 'الحالة', before: 'مقبول', after: 'تم التجهيز'}},
    {id: 'h4', icon: 'edit', actor: anna, time: '2026-11-12T12:10:00+03:00', title: 'غيّرت العنوان', change: {label: 'العنوان', before: 'شارع العليا, 10', after: 'شارع العليا, 12, شقة. 4'}},
    {id: 'h5', icon: 'shopping_cart', actor: robot, time: '2026-11-12T10:14:00+03:00', title: 'استلم الطلب', text: '5٬070 ر.س., الدفع بالبطاقة'},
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
