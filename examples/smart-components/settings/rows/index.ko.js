// rows 유형은 앞에 이름, 끝에 컨트롤을 표시합니다. 짧은 옵션 행, 스위치, 슬라이더를 한눈에 볼 수 있습니다.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
