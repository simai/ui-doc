// 버튼을 누르면 스피너 두 개를 3초 동안 배치합니다. 기본 스피너는 1초 뒤에, delay="0"인 스피너는 즉시 나타납니다.
document.querySelector('#spinner-delay-run')?.addEventListener('click', () => {
  document.querySelectorAll('#spinner-delay-places [data-place]').forEach((place) => {
    const spinner = document.createElement('sf-spinner');
    spinner.setAttribute('infinite', '');
    spinner.setAttribute('label-hidden', '');
    spinner.setAttribute('label', '불러오는 중');
    if (place.dataset.place === '0') spinner.setAttribute('delay', '0');
    place.replaceChildren(spinner);
    setTimeout(() => spinner.remove(), 3000);
  });
});
