(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('[data-state="none"]').setItems({items: [
    {id: 'theme', text: 'اختيار المظهر', supporting: '1 دقيقة', icon: 'radio_button_unchecked'},
    {id: 'logo', text: 'إضافة شعار', supporting: '2 دقائق', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'ربط نطاق', supporting: '5 دقائق', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
