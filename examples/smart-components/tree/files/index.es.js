customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-files-demo]').forEach((tree) => {
    tree.items = [
      {
        label: 'Documentos',
        open: true,
        children: [
          {label: 'Contrato.pdf', kind: 'file'},
          {label: 'Presupuesto.xlsx', kind: 'file'},
        ],
      },
      {label: 'Imágenes', children: [{label: 'Portada.png', kind: 'file'}]},
      {label: 'README.md', kind: 'file'},
    ];
  });
});
