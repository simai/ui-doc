customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-files-demo]').forEach((tree) => {
    tree.items = [
      {
        label: 'Documenti',
        open: true,
        children: [
          {label: 'Contratto.pdf', kind: 'file'},
          {label: 'Preventivo.xlsx', kind: 'file'},
        ],
      },
      {label: 'Immagini', children: [{label: 'Copertina.png', kind: 'file'}]},
      {label: 'README.md', kind: 'file'},
    ];
  });
});
