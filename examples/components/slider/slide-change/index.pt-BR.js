const root = document.querySelector('.sf-slider');
const result = document.querySelector('#slider-change-result');

// O método bind() retorna null enquanto o motor Swiper não estiver carregado.
// Tente novamente até o controle estar pronto. O componente também o conecta ao inicializar.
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
    result.textContent = `Slide ${swiper.realIndex + 1} de ${slides.length}: ${image?.alt ?? ''}`;
  });
});
