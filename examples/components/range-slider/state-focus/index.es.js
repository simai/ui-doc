// El componente crea el tirador. Cuando está disponible, se le añade
// la clase focus-visible para mostrar el contorno del foco.
const show = () => {
  const handle = document.querySelector('.sf-range-slider-handle');
  if (handle) handle.classList.add('focus-visible');
  else requestAnimationFrame(show);
};
show();
