const root = document.querySelector('.sf-slider');
const result = document.querySelector('#slider-change-result');

// bind() devuelve null hasta que se carga el motor de Swiper. Se vuelve a intentar hasta
// que el control esté listo. Mientras tanto, el componente lo enlaza automáticamente.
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
    result.textContent = `Diapositiva ${swiper.realIndex + 1} de ${slides.length}: ${image?.alt ?? ''}`;
  });
});
