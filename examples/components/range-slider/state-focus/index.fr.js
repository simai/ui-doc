// La poignée est créée par le script du composant. L’exemple lui ajoute
// la classe focus-visible dès qu’elle existe pour afficher l’anneau de focus.
const show = () => {
  const handle = document.querySelector('.sf-range-slider-handle');
  if (handle) handle.classList.add('focus-visible');
  else requestAnimationFrame(show);
};
show();
