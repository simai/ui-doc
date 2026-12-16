// 누를 때마다 순환 버튼이 다음 값으로 이동해 change로 새 값을 알립니다. 속도 버튼은 아이콘 옆 텍스트를, 정렬 버튼은 아이콘 자체를 바꿉니다.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('change', (event) => {
    if (event.target.localName !== 'sf-button') return;
    docara.example.log('change', {previous: event.detail.previous, value: event.detail.value});
  });
};

initialize();
