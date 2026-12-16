customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-files-demo]').forEach((tree) => {
    tree.items = [
      {
        label: 'Dokumente',
        open: true,
        children: [
          {label: 'Vertrag.pdf', kind: 'file'},
          {label: 'Kostenplan.xlsx', kind: 'file'},
        ],
      },
      {label: 'Bilder', children: [{label: 'Titelbild.png', kind: 'file'}]},
      {label: 'README.md', kind: 'file'},
    ];
  });
});
