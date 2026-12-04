customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-files-demo]').forEach((tree) => {
    tree.items = [
      {
        label: 'ドキュメント',
        open: true,
        children: [
          {label: '契約.pdf', kind: 'file'},
          {label: '見積もり.xlsx', kind: 'file'},
        ],
      },
      {label: '画像', children: [{label: 'カバー.png', kind: 'file'}]},
      {label: 'README.md', kind: 'file'},
    ];
  });
});
