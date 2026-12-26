// Lo script del componente crea il cursore. Appena il cursore è disponibile, focus-visible ne mostra l’indicatore di focus.
const show = () => {
  const handle = document.querySelector('.sf-range-slider-handle');
  if (handle) handle.classList.add('focus-visible');
  else requestAnimationFrame(show);
};
show();
