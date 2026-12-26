customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-files-demo]').forEach((tree) => {
    tree.items = [
      {
        label: 'المستندات',
        open: true,
        children: [
          {label: 'العقد.pdf', kind: 'file'},
          {label: 'تقديرات.xlsx', kind: 'file'},
        ],
      },
      {label: 'الصور', children: [{label: 'الغلاف.png', kind: 'file'}]},
      {label: 'README.md', kind: 'file'},
    ];
  });
});
