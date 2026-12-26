// Le script ouvre la liste en réponse à un clic sur le drapeau.
const root = document.querySelector('.sf-country-code');
const open = () => {
  const toggle = root.querySelector('.sf-country-code-left[role="button"]');
  if (!toggle) { requestAnimationFrame(open); return; }
  if (!root.classList.contains('open')) toggle.click();
};
open();
