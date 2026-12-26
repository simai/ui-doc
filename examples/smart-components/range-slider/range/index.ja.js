// `change` は、ハンドルをリリースまたはキーで移動した際に1回だけ発生し、ドラッグ中の間は発生しないため、フィルターは1つの決定ごとに再読み込みされる。
const initializePriceRange = async () => {
  const slider = document.getElementById('price-range');
  const output = document.getElementById('price-range-output');
  if (!slider || !output || slider.dataset.exampleReady === 'true') return;
  slider.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-slider-range');
  slider.addEventListener('change', (event) => {
    const [from, to] = event.detail.values;
    output.value = `価格: ${from}–${to} 円`;
  });
};

initializePriceRange();
