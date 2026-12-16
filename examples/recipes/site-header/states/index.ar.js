const MANY = ['الكتالوج', 'التوصيل', 'الخدمة', 'عن الشركة', 'اتصل بنا', 'المقالات', 'العروض', 'البيع بالجملة', 'الوظائف', 'الضمان']
  .map((label, i) => ({id: i ? 'm' + i : 'catalog', label, href: '#m' + i}));
customElements.whenDefined('sf-menu').then(() => document.getElementById('many-menu').setAttribute('items', JSON.stringify(MANY)));
