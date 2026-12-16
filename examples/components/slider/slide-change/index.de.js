const root = document.querySelector('.sf-slider');
const result = document.querySelector('#slider-change-result');

// Solange die Swiper-Engine lädt, liefert bind() null. Wiederholen Sie den Aufruf, bis
// der Slider bereit ist. In der Zwischenzeit bindet ihn die Komponente selbst.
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
    result.textContent = `Folie ${swiper.realIndex + 1} von ${slides.length}: ${image?.alt ?? ''}`;
  });
});
