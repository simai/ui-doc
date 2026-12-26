// navigation="visited" 会将已完成的步骤显示为按钮，前进操作由页面处理。
document.querySelector('#steps-navigation-next')?.addEventListener('click', () => {
  const steps = document.querySelector('#steps-navigation');
  const current = Number(steps.getAttribute('current')) || 0;
  if (current < 4) steps.goToStep(current + 1);
});
