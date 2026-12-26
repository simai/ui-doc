(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#cancelled-steps').items = [
    {label: 'تم استلام الطلب', text: '12 نوفمبر, 10:14'},
    {label: 'جُهّز في المستودع', text: 'أُلغي لعدم توفر المنتج', state: 'error'},
    {label: 'سُلّم إلى شركة الشحن', state: 'skipped'},
    {label: 'تم الاستلام', state: 'skipped'},
  ];
})();
