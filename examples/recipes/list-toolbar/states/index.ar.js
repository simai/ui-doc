(async () => {
  await customElements.whenDefined('sf-button');
  document.querySelector('#many-views').menu = [
    'جميع المنتجات', 'مسوداتي', 'غير متوفر في المخزون', 'تخفيضات نوفمبر', 'المنتجات الجديدة', 'أغلى من 2٬000 ر.س.', 'دون صورة', 'دون وصف', 'أباريق وأواني شاي',
  ].map((text, index) => ({id: 'v' + index, text}));
})();
