(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#phone-delivery').items = [
    {value: 'courier', label: '送货上门', caption: '按您选择的时段送达', price: '350 卢布', term: '2–3天'},
    {value: 'pickup', label: '自提点取货', caption: '超过2,000个自提点', price: '150 卢布', term: '1–2天'},
  ];
})();
