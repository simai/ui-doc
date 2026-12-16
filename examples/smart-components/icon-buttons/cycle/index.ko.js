// 누를 때마다 순환 버튼이 다음 값으로 이동해 change로 알립니다. theme-cycle도 같은 방식으로 페이지 테마를 순환합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-button-icon');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('change', (event) => {
    if (event.target.localName !== 'sf-button-icon') return;
    docara.example.log('change', {previous: event.detail.previous, value: event.detail.value});
  });
};

initialize();
