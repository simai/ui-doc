// 누른 응답 버튼에 스피너가 표시됩니다. 이 예제는 삭제를 선택한 뒤 응답을 적용하지 않아 대기 상태를 유지합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const confirm = document.querySelector('sf-confirm[data-specimen="pending"]');
  if (!confirm || confirm.dataset.exampleReady === 'true') return;
  confirm.dataset.exampleReady = 'true';
  confirm.confirm();
};

initialize();
