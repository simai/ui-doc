// El icono de tipo viene de icono, luego tipo, luego la extensión del nombre, luego carpeta o archivo.
customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-icons]').forEach((tree) => {
    tree.items = [
      {label: 'Documentos', open: true, children: [
        {label: 'Contrato.pdf'},
        {label: 'Presupuesto.xlsx'},
        {label: 'Inicio', kind: 'page'},
      ]},
      {label: 'Medios', open: true, children: [
        {label: 'Portada.png'},
        {label: 'Clip.mp4'},
      ]},
      {label: 'Plantillas', kind: 'folder'},
      {label: 'settings.json'},
    ];
  });
});
