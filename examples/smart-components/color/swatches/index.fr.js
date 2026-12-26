// Chaque champ définit la couleur d’une série. Choisir une couleur du produit ou du sélecteur recolore ses barres.
document.addEventListener('input', (event) => {
  const key = event.target.closest?.('[data-series-control]')?.dataset.seriesControl;
  if (!key) return;
  for (const bar of document.querySelectorAll(`[data-series="${key}"]`)) {
    bar.style.background = event.detail?.value || '';
  }
});
