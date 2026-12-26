(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-notify')?.setItems({items: [
    {id: 'n1', text: 'طلب جديد 1042', supporting: '3٬490 ر.س. · 5 قبل دقائق', icon: 'shopping_bag'},
    {id: 'n2', text: 'ردّ المشتري', supporting: 'الطلب 1038 · قبل ساعة', icon: 'chat'},
    {id: 'n3', text: 'تنتهي صلاحية الشهادة بعد 5 أيام', supporting: 'northwind.example · أمس', icon: 'warning'},
  ], options: {hasMore: false}});
})();
