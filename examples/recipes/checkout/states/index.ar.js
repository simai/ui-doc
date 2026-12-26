(async () => {
  const delivery = [
    {value: 'courier', label: 'التوصيل مع مندوب', caption: 'نوصّل طلبك في الموعد المناسب لك', price: '350 ر.س.', term: '2–3 أيام'},
    {value: 'pickup', label: 'نقطة استلام', caption: 'أكثر من 2 000 نقطة استلام في أنحاء البلاد', price: '150 ر.س.', term: '1–2 أيام', badge: 'أوفر'},
    {value: 'post', label: 'البريد السعودي', caption: 'إلى أقرب فرع بريدي', price: '290 ر.س.', term: '5–9 أيام'},
  ];
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#state-blocked').items = delivery.map((item) => item.value === 'courier' ? {...item, disabled: true, caption: 'التوصيل غير متاح لهذا العنوان'} : item);
  document.querySelector('#state-invalid').items = [
    {value: 'card', label: 'بطاقة مصرفية عبر الإنترنت', caption: 'مدى, Visa, Mastercard'},
    {value: 'sbp', label: 'الدفع الفوري', caption: 'عبر تطبيق البنك'},
  ];
  document.querySelector('#state-many').items = delivery.concat([
    {value: 'express', label: 'توصيل سريع', caption: 'اليوم قبل 22:00, داخل الرياض فقط', price: '690 ر.س.', term: 'اليوم'},
    {value: 'locker', label: 'خزانة طرود', caption: 'الاستلام برمز', price: '120 ر.س.', term: '1–2 أيام'},
    {value: 'self', label: 'الاستلام من المتجر', caption: 'الرياض، شارع العليا, 12', price: 'مجانًا', term: 'غدًا'},
  ]);
})();
