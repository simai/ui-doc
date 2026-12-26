// 페이지가 라이브러리를 관리합니다. 필드가 요청하면 선택기를 열고 선택한 이미지를 setValue()로 전달합니다.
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
