// « Catalogue » définit region: "catalog" et ouvre un panneau aussi large que
// l’en-tête avec une colonne par rubrique. Sans <template slot="region-catalog">,
// le menu utilise les enfants de l’entrée. Ici, le code ouvre ce panneau
// avant le premier clic. La barre le ferme lorsque des entrées rejoignent
// ou quittent « Plus ». L’exemple le rouvre jusqu’à ce que le lecteur
// décide lui-même d’ouvrir ou de fermer une branche.
const showOpen = async () => {
  await customElements.whenDefined('sf-menu');
  const menu = document.getElementById('row-region');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  let touched = false;
  const open = async () => {
    if (touched) return;
    for (const id of ['catalog']) await menu.open(id);
  };
  menu.addEventListener('sf-menu-toggle', (event) => {
    if (event.detail.source === 'user') touched = true;
  });
  menu.addEventListener('sf-menu-overflow', open);
  await menu.updateComplete;
  await open();
};

showOpen();
