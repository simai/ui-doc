customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-files-demo]').forEach((tree) => {
    tree.items = [
      {
        label: '文档',
        open: true,
        children: [
          {label: '合同.pdf', kind: 'file'},
          {label: '预算.xlsx', kind: 'file'},
        ],
      },
      {label: '图片', children: [{label: '封面.png', kind: 'file'}]},
      {label: 'README.md', kind: 'file'},
    ];
  });
});
