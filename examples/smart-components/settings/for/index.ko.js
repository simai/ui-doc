// for로 다른 위치에 있는 버튼을 지정하면 패널이 그 버튼 아래에 열립니다.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
