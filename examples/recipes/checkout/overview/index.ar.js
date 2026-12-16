(async () => {
  const delivery = [
    {value: 'courier', label: 'التوصيل مع مندوب', caption: 'نوصّل طلبك في الموعد المناسب لك', price: '350 ر.س.', term: '2–3 أيام'},
    {value: 'pickup', label: 'نقطة استلام', caption: 'أكثر من 2 000 نقطة استلام في أنحاء البلاد', price: '150 ر.س.', term: '1–2 أيام', badge: 'أوفر'},
    {value: 'post', label: 'البريد السعودي', caption: 'إلى أقرب فرع بريدي', price: '290 ر.س.', term: '5–9 أيام'},
  ];
  const payment = [
    {value: 'card', label: 'بطاقة مصرفية عبر الإنترنت', caption: 'مدى, Visa, Mastercard'},
    {value: 'sbp', label: 'الدفع الفوري', caption: 'عبر تطبيق البنك'},
    {value: 'cash', label: 'الدفع عند الاستلام', caption: 'نقدًا أو بالبطاقة عند التسليم'},
  ];
  const GOODS = 4720;
  const money = (value) => value.toLocaleString('ar-SA', {style: 'currency', currency: 'SAR', maximumFractionDigits: 0});
  // تُحمَّل المكوّنات الموجودة في الخطوات المخفية عند فتحها. انتظر المكوّنات الظاهرة فقط.
  await Promise.all(['sf-steps', 'sf-input-choice', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const steps = $('#checkout-steps');
  const next = $('#next');
  const back = $('#back');
  const narrow = matchMedia('(width < 44rem)');
  let current = 1;
  let total = GOODS + 350;

  $('#delivery').items = delivery;
  $('#payment').setAttribute('items', JSON.stringify(payment));

  const render = () => {
    document.querySelectorAll('[data-step]').forEach((section) => { section.hidden = Number(section.dataset.step) !== current; });
    steps.setAttribute('current', String(current));
    back.hidden = current === 0;
    const word = current === 3 ? 'تأكيد الطلب' : 'التالي';
    // لا يظهر عمود «طلبك» على الهاتف، فيُعرض الإجمالي داخل الزر الأساسي.
    next.setAttribute('text', narrow.matches ? `${word} · ${money(total)}` : word);
    $('#summary').hidden = narrow.matches;
    if (current === 3) fillConfirm();
  };
  // يُحمّل الملخص عند فتح الخطوة التي تحتويه؛ مرّر البيانات بعد إظهارها.
  const fillConfirm = async () => {
    await customElements.whenDefined('sf-list-description');
    $('#confirm-list').items = [
      {label: 'التوصيل', value: 'التوصيل مع مندوب, 18 نوفمبر'},
      {label: 'العنوان', value: 'الرياض، شارع العليا, 12, شقة. 4'},
      {label: 'المستلِم', value: 'مريم منصور, +966 50 123 4567'},
      {label: 'الدفع', value: 'بطاقة مصرفية عبر الإنترنت'},
    ];
  };

  $('#delivery').addEventListener('change', () => {
    const chosen = delivery.find((item) => item.value === $('#delivery').value);
    if (!chosen) return;
    const price = Number(chosen.price.replace(/\D/g, '')) || 0;
    total = GOODS + price;
    $('#sum-delivery').textContent = chosen.price;
    $('#sum-total').textContent = money(total);
    render();
  });
  steps.addEventListener('sf-steps-change', (event) => {
    const index = event.detail?.current ?? event.detail?.index;
    if (index != null) { current = Number(index); render(); }
  });
  next.addEventListener('click', () => {
    if (current < 3) { current += 1; render(); return; }
    SF.notify({status: 'success', title: 'الطلب № 48 215 تم تسجيله', text: 'أرسلنا التفاصيل بالبريد الإلكتروني.'});
  });
  back.addEventListener('click', () => { if (current > 0) { current -= 1; render(); } });
  narrow.addEventListener('change', render);
  render();
})();
