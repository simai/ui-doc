(async () => {
  await Promise.all(['sf-steps', 'sf-list-timeline'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#phone-steps').items = [
    {label: '주문 접수', text: '11월 12일, 10:14'},
    {label: '포장 완료', text: '11월 12일, 15:40'},
    {label: '배송사에 인계', text: '11월 15일 예정'},
    {label: '수령 완료'},
  ];
  const anna = {name: '안나 코토바', hue: 'teal'};
  document.querySelector('#phone-history').items = [
    {id: 'h1', icon: 'local_shipping', actor: {name: '로봇', system: true}, time: '2026-11-13T09:05:00+03:00', title: '주문을 SDA에 전달했습니다.', text: '트랙 1 234 567 890'},
    {id: 'h2', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: '상태 변경', change: {label: '상태', before: '접수', after: '포장 완료'}},
  ];
})();
