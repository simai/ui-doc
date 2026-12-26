(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-start').setItems({items: [
    {id: 'theme', text: 'اختيار المظهر', supporting: 'تم', icon: 'check_circle'},
    {id: 'logo', text: 'إضافة شعار', supporting: 'تم', icon: 'check_circle'},
    {id: 'page', text: 'إنشاء الصفحة الأولى', supporting: 'تم', icon: 'check_circle'},
    {id: 'domain', text: 'ربط نطاق بمتجر الموقع', supporting: '5 دقائق', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'دعوة الزملاء', supporting: '1 دقيقة', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
