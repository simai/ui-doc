// 타일은 버튼 하나입니다. 누르면 요소 ID를 담은 sf-tile-metric-open 이벤트를 보내며 페이지가 상세 정보를 엽니다.

const initialize = async () => {
  await customElements.whenDefined('sf-tile-metric');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-tile-metric-open', (event) => {
    docara.example.log('sf-tile-metric-open', event.detail);
  });
};

initialize();
