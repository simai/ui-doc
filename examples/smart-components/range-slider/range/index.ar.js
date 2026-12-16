// يصل `change` بمجرد تحرير المقبض أو نقله بواسطة مفتاح ، وليس أثناء سحبه ، لذلك يتم إعادة تحميل المرشح مرة واحدة لكل قرار.
const initializePriceRange = async () => {
  const slider = document.getElementById('price-range');
  const output = document.getElementById('price-range-output');
  if (!slider || !output || slider.dataset.exampleReady === 'true') return;
  slider.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-slider-range');
  slider.addEventListener('change', (event) => {
    const [from, to] = event.detail.values;
    output.value = `السعر: ${from}–${to} روبل`;
  });
};

initializePriceRange();
