// La lista se abre al pulsar la bandera, igual que cuando lo hace un usuario.
const root = document.querySelector('.sf-country-code');
const open = () => {
  const toggle = root.querySelector('.sf-country-code-left[role="button"]');
  if (!toggle) { requestAnimationFrame(open); return; }
  if (!root.classList.contains('open')) toggle.click();
};
open();
