(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelectorAll('[data-demo="density-choice"]').forEach((choice) => {
    choice.items = [
      {value: 'card', label: 'بطاقة مصرفية عبر الإنترنت', caption: 'مدى, Visa, Mastercard'},
      {value: 'sbp', label: 'الدفع الفوري', caption: 'عبر تطبيق البنك'},
      {value: 'cash', label: 'الدفع عند الاستلام', caption: 'نقدًا أو بالبطاقة عند التسليم'},
    ];
  });
})();
