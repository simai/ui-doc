// navigation="visited"에서는 앞 단계가 버튼이 되고 다음 단계로의 이동은 페이지가 처리합니다.
document.querySelector('#steps-navigation-next')?.addEventListener('click', () => {
  const steps = document.querySelector('#steps-navigation');
  const current = Number(steps.getAttribute('current')) || 0;
  if (current < 4) steps.goToStep(current + 1);
});
