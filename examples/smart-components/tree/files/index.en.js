customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-files-demo]').forEach((tree) => {
    tree.items = [
      {
        label: 'Documents',
        open: true,
        children: [
          {label: 'Contract.pdf', kind: 'file'},
          {label: 'Estimate.xlsx', kind: 'file'},
        ],
      },
      {label: 'Images', children: [{label: 'Cover.png', kind: 'file'}]},
      {label: 'README.md', kind: 'file'},
    ];
  });
});
