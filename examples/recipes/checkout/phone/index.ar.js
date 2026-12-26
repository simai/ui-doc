(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#phone-delivery').items = [
    {value: 'courier', label: 'التوصيل مع مندوب', caption: 'نوصّل طلبك في الموعد المناسب لك', price: '350 ر.س.', term: '2–3 أيام'},
    {value: 'pickup', label: 'نقطة استلام', caption: 'أكثر من 2 000 نقاط استلام', price: '150 ر.س.', term: '1–2 أيام'},
  ];
})();
