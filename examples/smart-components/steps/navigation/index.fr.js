// Le mode visited permet de revenir en arrière. La page gère le passage à l’étape suivante.
document.querySelector('#steps-navigation-next')?.addEventListener('click', () => {
  const steps = document.querySelector('#steps-navigation');
  const current = Number(steps.getAttribute('current')) || 0;
  if (current < 4) steps.goToStep(current + 1);
});
