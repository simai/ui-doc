// توجد صور مجموعة التوثيق (D22) بجوار ملفات المثال.
customElements.whenDefined('sf-input-choice').then(() => {
  document.getElementById('template').setAttribute('items', JSON.stringify([
    {value: 'shop', label: 'المتجر', caption: 'كتالوج وسلة ودفع', image: 'assets/document-07-16x9.svg'},
    {value: 'corp', label: 'موقع شركة', caption: 'خدمات ومشروعات ومعلومات الاتصال', image: 'assets/document-08-16x9.svg'},
    {value: 'docs', label: 'التوثيق', caption: 'مقالات مع بحث وفهرس', image: 'assets/document-06-16x9.svg'}]));
});
