document.querySelectorAll('[data-swiper-demo="lifecycle"]').forEach((demo) => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = () => {
    if (typeof window.Swiper !== 'function') return window.setTimeout(start, 50);
    const root = demo.querySelector('.swiper');
    const wrapper = root.querySelector('.swiper-wrapper');
    const swiper = new window.Swiper(root, {
      keyboard: true,
      speed: reducedMotion ? 0 : 300,
      spaceBetween: 12,
      navigation: {
        prevEl: demo.querySelector('[data-swiper-prev]'),
        nextEl: demo.querySelector('[data-swiper-next]'),
      },
    });

    demo.querySelector('[data-swiper-add]').addEventListener('click', () => {
      const slide = wrapper.firstElementChild.cloneNode(true);
      const titles = ['작은 주방을 위한 다섯 가지 아이디어', '침실 조명 연출법 세 가지', '창가에 꾸미는 작업 공간', '현관 수납'];
      slide.querySelector('div').textContent = titles[(wrapper.children.length - 2) % titles.length] ?? `글 ${wrapper.children.length + 1}`;
      wrapper.append(slide);
      swiper.update();
      swiper.slideTo(wrapper.children.length - 1);
    });

    demo.querySelector('[data-swiper-remove]').addEventListener('click', () => {
      if (wrapper.children.length <= 1) return;
      wrapper.lastElementChild.remove();
      swiper.update();
    });
  };
  start();
});
