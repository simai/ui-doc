customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-sizes]').forEach((tree) => {
    tree.items = [
      {label: 'Catálogo', open: true, children: [
        {label: 'Chá', open: true, children: [{label: 'Verde', kind: 'page'}, {label: 'Vermelho', kind: 'page'}]},
        {label: 'Vasilha', kind: 'page'},
      ]},
      {label: 'Entrega', kind: 'page'},
    ];
  });
});
