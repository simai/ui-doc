// Das Komponentenskript erzeugt den Griff. Für den Fokusring wird
// die Klasse focus-visible gesetzt, sobald der Griff vorhanden ist.
const show = () => {
  const handle = document.querySelector('.sf-range-slider-handle');
  if (handle) handle.classList.add('focus-visible');
  else requestAnimationFrame(show);
};
show();
