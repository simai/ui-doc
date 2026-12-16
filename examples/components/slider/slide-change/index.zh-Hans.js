// 轮播实例就绪后，使用页面的简体中文文案重新生成分页按钮。
for (const region of document.querySelectorAll('.sf-slider[lang="zh-Hans"]')) {
  const updateLabels = () => {
    const slider = region.querySelector('.swiper')?.swiper;
    if (!slider?.pagination?.el) return false;
    SF.language.register('sf-swiper', 'zh-Hans', {goToSlide: '转到第 {n} 张幻灯片'});
    slider.pagination.render();
    slider.pagination.update();
    return true;
  };
  if (!updateLabels()) {
    const observer = new MutationObserver(() => {
      if (updateLabels()) observer.disconnect();
    });
    observer.observe(region, {childList: true, subtree: true});
  }
}

const root = document.querySelector('.sf-slider');
const result = document.querySelector('#slider-change-result');

// Swiper 加载前 bind() 会返回 null；等待组件完成自动绑定后再读取轮播实例。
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
    result.textContent = `第 ${swiper.realIndex + 1} 张，共 ${slides.length} 张：${image?.alt ?? ''}`;
  });
});
