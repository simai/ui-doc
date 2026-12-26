// change가 선택한 항목을 전달합니다. 현재 값은 요소의 value, 현재 레이블은 triggerText에서 읽습니다. 조상에서 수신하면 내부 필드의 네이티브 이벤트도 받으므로 드롭다운 자체 이벤트만 처리합니다.
const initializeViewPicker = async () => {
  const picker = document.getElementById('view-picker');
  const output = document.getElementById('view-picker-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-dropdown');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    output.value = picker.value
      ? `발표: ${picker.triggerText} (${picker.value})`
      : '선택된 프레젠테이션이 없습니다.';
  });
};

initializeViewPicker();
