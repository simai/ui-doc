// 이 예제의 선택기는 apply="none"으로 자체 값만 변경합니다. 페이지 언어를 바꾸는 대신 각 선택기가 보낸 change를 표시합니다.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
