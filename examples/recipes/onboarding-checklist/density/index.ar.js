(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelectorAll('[data-demo="density-start"]').forEach((list) => list.setItems({items: [
    {id: 'theme', text: 'اختيار المظهر', supporting: 'تم', icon: 'check_circle'},
    {id: 'logo', text: 'إضافة شعار', supporting: '2 دقائق', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'ربط نطاق', supporting: '5 دقائق', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}}));
})();
