// Le chevron à côté du nom d’une rubrique ouvre sa branche dans la barre.
// Pour montrer les panneaux sans clic, l’exemple ouvre le chemin actif par code :
// « Catalogue » sous la barre et « Équipement de pompage » à côté. La barre
// ferme ses panneaux quand une rubrique entre dans « Plus » ou en sort.
// L’exemple rétablit le chemin tant que le lecteur ne manipule pas une branche.
const showOpen = async () => {
  await customElements.whenDefined('sf-menu');
  const menu = document.getElementById('row-panels');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  let touched = false;
  const open = async () => {
    if (touched) return;
    for (const id of ['catalog', 'pumps']) await menu.open(id);
  };
  menu.addEventListener('sf-menu-toggle', (event) => {
    if (event.detail.source === 'user') touched = true;
  });
  menu.addEventListener('sf-menu-overflow', open);
  await menu.updateComplete;
  await open();
};

showOpen();
