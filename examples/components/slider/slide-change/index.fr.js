const root = document.querySelector('.sf-slider');
const result = document.querySelector('#slider-change-result');

// bind() renvoie null tant que le moteur Swiper n’est pas chargé. Réessayez jusqu’à
// ce que le diaporama soit prêt. Entre-temps, le composant effectue sa propre liaison.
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
    result.textContent = `Diapositive ${swiper.realIndex + 1} sur ${slides.length} : ${image?.alt ?? ''}`;
  });
});
