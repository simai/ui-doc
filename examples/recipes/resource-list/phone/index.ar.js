(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-sites')?.setItems({items: [
    {id: 's1', text: 'متجر «نسيم الشمال»', supporting: 'northwind.example · المتجر', icon: 'storefront'},
    {id: 's3', text: 'مدونة السفر', supporting: 'travel.example · مدونة', icon: 'article', badge: {text: 'الشهادة', tone: 'warning'}},
    {id: 's9', text: 'مقهى الحديقة', supporting: 'sadovaya.coffee · بطاقة تعريف', icon: 'local_cafe'},
  ], options: {hasMore: false}});
})();
