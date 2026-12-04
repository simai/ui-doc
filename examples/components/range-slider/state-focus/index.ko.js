// 스크립트가 손잡이를 생성하므로 생성된 후 focus-visible 클래스를
// 추가해 포커스 링을 표시합니다.
const show = () => {
  const handle = document.querySelector('.sf-range-slider-handle');
  if (handle) handle.classList.add('focus-visible');
  else requestAnimationFrame(show);
};
show();
