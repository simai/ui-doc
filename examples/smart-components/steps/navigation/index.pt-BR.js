// navigation="visited": os passos atrás do atual são botões; a página avança sozinha.
document.querySelector('#steps-navigation-next')?.addEventListener('click', () => {
  const steps = document.querySelector('#steps-navigation');
  const current = Number(steps.getAttribute('current')) || 0;
  if (current < 4) steps.goToStep(current + 1);
});
