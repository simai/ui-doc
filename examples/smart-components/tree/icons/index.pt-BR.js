// O ícone do tipo vem do ícone, depois do tipo, depois da extensão do nome, e, em seguida, do diretório ou arquivo.
customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-icons]').forEach((tree) => {
    tree.items = [
      {label: 'Documentos', open: true, children: [
        {label: 'Contrato.pdf'},
        {label: 'Orçamento.xlsx'},
        {label: 'Início', kind: 'page'},
      ]},
      {label: 'Mídia', open: true, children: [
        {label: 'Capa.png'},
        {label: 'Vídeo.mp4'},
      ]},
      {label: 'Modelos', kind: 'folder'},
      {label: 'settings.json'},
    ];
  });
});
