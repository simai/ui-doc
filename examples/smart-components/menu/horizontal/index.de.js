// Der Pfeil öffnet den Menübereich. Das Beispiel öffnet vorab den Katalog unter der Leiste und daneben die Pumpentechnik. Nach Änderungen am Überlauf stellt es den Pfad wieder her, bis ein Besucher selbst einen Zweig betätigt.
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
