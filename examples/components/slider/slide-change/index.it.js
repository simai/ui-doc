const root = document.querySelector('.sf-slider');
const result = document.querySelector('#slider-change-result');

// Finché Swiper non è caricato, bind() restituisce null. Riprova quando lo slider è pronto. Nel frattempo il componente lo inizializza automaticamente.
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
    result.textContent = `Diapositiva ${swiper.realIndex + 1} di ${slides.length}: ${image?.alt ?? ''}`;
  });
});
