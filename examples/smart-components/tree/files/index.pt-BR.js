customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-files-demo]').forEach((tree) => {
    tree.items = [
      {
        label: 'Documentos',
        open: true,
        children: [
          {label: 'Contrato.pdf', kind: 'file'},
          {label: 'Orçamento.xlsx', kind: 'file'},
        ],
      },
      {label: 'Imagens', children: [{label: 'Capa.png', kind: 'file'}]},
      {label: 'README.md', kind: 'file'},
    ];
  });
});
