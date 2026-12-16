customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-files-demo]').forEach((tree) => {
    tree.items = [
      {
        label: '문서',
        open: true,
        children: [
          {label: '계약서.pdf', kind: 'file'},
          {label: '견적서.xlsx', kind: 'file'},
        ],
      },
      {label: '이미지', children: [{label: '표지.png', kind: 'file'}]},
      {label: 'README.md', kind: 'file'},
    ];
  });
});
