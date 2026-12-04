// 드래그 중에는 change를 보내지 않습니다. 손잡이를 놓거나 키로 이동할 때 한 번 발생하므로 확정한 값마다 필터를 한 번 갱신합니다.
const initializePriceRange = async () => {
  const slider = document.getElementById('price-range');
  const output = document.getElementById('price-range-output');
  if (!slider || !output || slider.dataset.exampleReady === 'true') return;
  slider.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-slider-range');
  slider.addEventListener('change', (event) => {
    const [from, to] = event.detail.values;
    output.value = `가격: ${from}–${to} RUB`;
  });
};

initializePriceRange();
