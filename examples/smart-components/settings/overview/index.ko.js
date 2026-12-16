// 버튼이 패널을 엽니다. 선택 항목은 다음 단계로 들어가고 스위치는 행에서 전환됩니다. 로그는 변경 요청(change)과 적용 결과(changed)를 표시합니다.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
