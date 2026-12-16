// ページがライブラリを所有しています。フィールドがそれを要求したとき、ページはピッカーを「開き」その選択された画像を setValue() で返します。
const initializeSourcesExample = async () => {
  await customElements.whenDefined('sf-input-image');
  const field = document.getElementById('image-sources');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('sf-input-image-library', () => {
    field.setValue({value: '18', label: 'place-07-16x9.svg', mime: 'image/svg+xml', size: 557, href: 'assets/place-07-16x9.svg'});
  });
};

initializeSourcesExample();
