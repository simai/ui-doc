const root = document.querySelector('.sf-slider');
const result = document.querySelector('#slider-change-result');

// Swiper が読み込まれるまで bind() は null を返すため、スライダーの準備が整うまで待ちます。並行してコンポーネント自身も初期化を行います。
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
    result.textContent = `スライド ${swiper.realIndex + 1} / ${slides.length}：${image?.alt ?? ''}`;
  });
});
