// Con navigation="visited" i passaggi precedenti a quello corrente sono pulsanti. La pagina gestisce l’avanzamento.
document.querySelector('#steps-navigation-next')?.addEventListener('click', () => {
  const steps = document.querySelector('#steps-navigation');
  const current = Number(steps.getAttribute('current')) || 0;
  if (current < 4) steps.goToStep(current + 1);
});
