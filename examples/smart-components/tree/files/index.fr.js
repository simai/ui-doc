customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-files-demo]').forEach((tree) => {
    tree.items = [
      {
        label: 'Documents',
        open: true,
        children: [
          {label: 'Contrat.pdf', kind: 'file'},
          {label: 'Devis.xlsx', kind: 'file'},
        ],
      },
      {label: 'Images', children: [{label: 'Couverture.png', kind: 'file'}]},
      {label: 'README.md', kind: 'file'},
    ];
  });
});
