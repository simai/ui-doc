// 轮播实例就绪后，使用页面的简体中文文案重新生成分页按钮。
for (const region of document.querySelectorAll('.sf-carousel[lang="zh-Hans"]')) {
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
