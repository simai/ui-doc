const root = document.querySelector('.sf-slider');
const result = document.querySelector('#slider-change-result');

// Swiper 엔진이 준비될 때까지 bind()는 null을 반환합니다. 준비되면
// 컴포넌트가 연결하므로 그때까지 다시 시도합니다.
const whenBound = () => new Promise((resolve) => {
  const attempt = () => {
    const swiper = window.SF?.Slider?.bind(root);
    if (swiper) resolve(swiper); else setTimeout(attempt, 100);
  };
  attempt();
});

whenBound().then((swiper) => {
  const slides = root.querySelectorAll('.swiper-slide');
  swiper.on('slideChange', () => {
    const image = slides[swiper.activeIndex]?.querySelector('img');
    result.textContent = `슬라이드 ${swiper.realIndex + 1} 중 ${slides.length}: ${image?.alt ?? ''}`;
  });
});
