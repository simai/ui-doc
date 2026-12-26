// theme-cycle은 SF.Loader로 테마를 전환합니다. 이 예제는 자체 테마(theme_switch=true)를 사용하므로 예제의 테마만 바뀌고 change로 결과를 알립니다.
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
