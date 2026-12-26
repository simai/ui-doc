(async () => {
  await Promise.all(['sf-steps', 'sf-list-timeline'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#phone-steps').items = [
    {label: '注文受付済み', text: '11月12日 10:14'},
    {label: '梱包完了', text: '11月12日 15:40'},
    {label: '配送業者に引き渡し済み', text: '11月15日予定'},
    {label: '受取済み'},
  ];
  const anna = {name: 'アンナ・コトー', hue: 'teal'};
  document.querySelector('#phone-history').items = [
    {id: 'h1', icon: 'local_shipping', actor: {name: 'ロボット', system: true}, time: '2026-11-13T09:05:00+03:00', title: '配送業者に引き渡しました', text: '追跡番号 1234567890'},
    {id: 'h2', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'ステータスを変更しました', change: {label: 'ステータス', before: '受付済み', after: '梱包中'}},
  ];
})();
