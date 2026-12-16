// drill 모드에서는 값이 이름 아래에 표시됩니다. 누르면 같은 패널에 옵션과 뒤로 가기가 열립니다. 스위치는 해당 행 안에서 동작합니다.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
