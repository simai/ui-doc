// L’icône est choisie par priorité : icon, kind, extension du nom, puis dossier ou fichier.
customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-icons]').forEach((tree) => {
    tree.items = [
      {label: 'Documents', open: true, children: [
        {label: 'Contrat.pdf'},
        {label: 'Devis.xlsx'},
        {label: 'Accueil', kind: 'page'},
      ]},
      {label: 'Médias', open: true, children: [
        {label: 'Couverture.png'},
        {label: 'Vidéo.mp4'},
      ]},
      {label: 'Modèles', kind: 'folder'},
      {label: 'settings.json'},
    ];
  });
});
