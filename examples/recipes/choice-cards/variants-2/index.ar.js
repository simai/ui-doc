const ALL = [
  {value: 'forms', label: 'النماذج', caption: 'الطلبات والملاحظات'},
  {value: 'blog', label: 'المقالات', caption: 'موجز وأقسام'},
  {value: 'search', label: 'بحث', caption: 'في الموقع كله'},
  {value: 'seo', label: 'SEO', caption: 'وسوم وصفية وخريطة الموقع'},
  {value: 'crm', label: 'Bitrix24', caption: 'إرسال الطلبات إلى CRM'},
  {value: '1c', label: '1من', caption: 'المنتجات والمخزون'},
  {value: 'pay', label: 'الدفع', caption: 'YooKassa, الدفع الفوري'},
  {value: 'delivery', label: 'التوصيل', caption: 'شركة الشحن والبريد'},
  {value: 'reviews', label: 'التقييمات', caption: 'مع المراجعة قبل النشر'}];
const FIRST = 6;
Promise.all(['sf-input-choice', 'sf-button'].map((t) => customElements.whenDefined(t))).then(() => {
  const choice = document.getElementById('modules');
  const more = document.getElementById('modules-all');
  let picked = ['forms', 'search', 'pay'];
  const draw = (all) => {
    const shown = all ? ALL : ALL.filter((item, i) => i < FIRST || picked.includes(item.value));
    choice.setAttribute('items', JSON.stringify(shown));
    choice.setAttribute('value', picked.join(','));
    more.hidden = all || shown.length === ALL.length;
    more.setAttribute('text', `عرض الكل ${ALL.length}`);
  };
  choice.addEventListener('change', (event) => { picked = [].concat(event.detail.value ?? []); });
  more.addEventListener('click', () => {
    draw(true);
    requestAnimationFrame(() => choice.querySelectorAll('input')[FIRST]?.focus());
  });
  draw(false);
});
