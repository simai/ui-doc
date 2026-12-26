// Der Katalog öffnet einen Bereich über die Breite der Kopfzeile mit einer Spalte je Unterabschnitt. Ohne eigenes Template stammen die Spalten aus den Kindeinträgen. Das Beispiel öffnet den Bereich initial und nach Änderungen am Überlauf, bis jemand selbst einen Zweig betätigt.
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
