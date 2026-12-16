// كل علامة تبويب تحتوي على href: الصف عبارة عن شريط من الروابط ، يقول الحالي aria-current  —  "صفحة".
(async () => {
  await customElements.whenDefined('sf-tabs');
  document.querySelector('#tabs-links')?.setItems([
    {key: 'main', label: 'الطلب', href: '#order-main'},
    {key: 'goods', label: 'المنتجات', count: 3, href: '#order-goods'},
    {key: 'delivery', label: 'التوصيل', href: '#order-delivery'},
    {key: 'history', label: 'السجلّ', href: '#order-history'},
  ]);
})();
