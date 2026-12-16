(async () => {
  const L = ['注文受付済み', '梱包完了', '配送業者に引き渡し済み', '受取済み'];
  const states = {
    packed: {current: 1, items: [{label: L[0], text: '11月12日 10:14'}, {label: L[1], text: '本日18:00まで'}, {label: L[2], text: '11月15日予定'}, {label: L[3]}]},
    shipping: {current: 2, items: [{label: L[0], text: '11月12日 10:14'}, {label: L[1], text: '11月12日 15:40'}, {label: L[2], text: '11月13日 09:05 · 11月15日予定'}, {label: L[3]}]},
    late: {current: 2, notice: ['warning', 'お届けは11月17日に変更となりました', '配送業者の倉庫が混雑しています。配送の前日に担当者からお電話します。'],
      items: [{label: L[0], text: '11月12日 10:14'}, {label: L[1], text: '11月12日 15:40'}, {label: L[2], text: '11月17日予定', state: 'error'}, {label: L[3]}]},
    cancelled: {current: 1, notice: ['error', '11月12日に注文をキャンセルしました', 'ご注文の急須は在庫切れです。3日以内にカードに返金します。'],
      items: [{label: L[0], text: '11月12日 10:14'}, {label: L[1], text: '在庫切れのためキャンセル', state: 'error'}, {label: L[2], state: 'skipped'}, {label: L[3], state: 'skipped'}]},
    done: {current: 4, items: [{label: L[0], text: '11月12日 10:14'}, {label: L[1], text: '11月12日 15:40'}, {label: L[2], text: '11月13日 09:05'}, {label: L[3], text: '11月15日 14:20'}]},
  };
  const anna = {name: 'アンナ・コトー', hue: 'teal'};
  const robot = {name: 'ロボット', system: true};
  const history = [
    {id: 'h1', icon: 'local_shipping', actor: robot, time: '2026-11-13T09:05:00+03:00', title: '配送業者に引き渡しました', text: '追跡番号 1234567890'},
    {id: 'h2', icon: 'chat_bubble', kind: 'comment', actor: anna, time: '2026-11-12T16:02:00+03:00', title: 'コメントを残した', text: 'お客様は18時以降の配達を希望しています。'},
    {id: 'h3', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'ステータスを変更しました', change: {label: 'ステータス', before: '受付済み', after: '梱包中'}},
    {id: 'h4', icon: 'edit', actor: anna, time: '2026-11-12T12:10:00+03:00', title: '住所変更', change: {label: '住所', before: '桜町10番地', after: '桜町12番地 4号室'}},
    {id: 'h5', icon: 'shopping_cart', actor: robot, time: '2026-11-12T10:14:00+03:00', title: '注文受付済み', text: '5,070円、カード払い'},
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
