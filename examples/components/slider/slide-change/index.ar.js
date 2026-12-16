const root = document.querySelector('.sf-slider');
const result = document.querySelector('#slider-change-result');

// تُرجع bind() القيمة null حتى يُحمّل محرّك Swiper. أعد المحاولة حتى يجهز العارض للربط.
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
    result.textContent = `الشريحة ${ swiper.realIndex + 1} من ${slides.length}: ${image?.alt ?? ''}`;
  });
});
