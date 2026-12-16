customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-sizes]').forEach((tree) => {
    tree.items = [
      {label: 'الكتالوج', open: true, children: [
        {label: 'الشاي', open: true, children: [{label: 'الأخضر', kind: 'page'}, {label: 'الأحمر', kind: 'page'}]},
        {label: 'تجهيزات المطابخ', kind: 'page'},
      ]},
      {label: 'التوصيل', kind: 'page'},
    ];
  });
});
