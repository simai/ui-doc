// O script do componente cria o puxador. Depois de criá-lo, o exemplo aplica
// a classe focus-visible para mostrar o indicador de foco.
const show = () => {
  const handle = document.querySelector('.sf-range-slider-handle');
  if (handle) handle.classList.add('focus-visible');
  else requestAnimationFrame(show);
};
show();
