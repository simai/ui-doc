// 松开滑块或用键盘移动后触发 change；拖动中不触发，因此每次完成调整只重新筛选一次。
const initializePriceRange = async () => {
  const slider = document.getElementById('price-range');
  const output = document.getElementById('price-range-output');
  if (!slider || !output || slider.dataset.exampleReady === 'true') return;
  slider.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-slider-range');
  slider.addEventListener('change', (event) => {
    const [from, to] = event.detail.values;
    output.value = `价格：${from}–${to} 元`;
  });
};

initializePriceRange();
