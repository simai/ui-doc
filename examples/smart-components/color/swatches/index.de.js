// Jede Serie bezieht die Farbe aus ihrem Feld. Das Auswählen einer
// Produktfarbe oder einer Farbe im Wähler färbt die Balken der Serie neu.
document.addEventListener('input', (event) => {
  const key = event.target.closest?.('[data-series-control]')?.dataset.seriesControl;
  if (!key) return;
  for (const bar of document.querySelectorAll(`[data-series="${key}"]`)) {
    bar.style.background = event.detail?.value || '';
  }
});
