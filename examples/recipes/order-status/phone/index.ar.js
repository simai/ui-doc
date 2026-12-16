(async () => {
  await Promise.all(['sf-steps', 'sf-list-timeline'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#phone-steps').items = [
    {label: 'تم استلام الطلب', text: '12 نوفمبر, 10:14'},
    {label: 'جُهّز في المستودع', text: '12 نوفمبر, 15:40'},
    {label: 'سُلّم إلى شركة الشحن', text: 'متوقع 15 نوفمبر'},
    {label: 'تم الاستلام'},
  ];
  const anna = {name: 'ليلى منصور', hue: 'teal'};
  document.querySelector('#phone-history').items = [
    {id: 'h1', icon: 'local_shipping', actor: {name: 'النظام الآلي', system: true}, time: '2026-11-13T09:05:00+03:00', title: 'سلّم الطلب إلى شركة الشحن', text: 'رقم التتبع 1 234 567 890'},
    {id: 'h2', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'غيّرت الحالة', change: {label: 'الحالة', before: 'مقبول', after: 'تم التجهيز'}},
  ];
})();
