// change는 표시 문자열(formattedValue)과 서버에서 사용할 YYYY-MM-DD(value)를 함께 전달합니다.
const initializeMeetingDate = async () => {
  const picker = document.getElementById('meeting-date');
  const output = document.getElementById('meeting-date-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, formattedValue} = event.detail;
    output.value = value ? `선택됨: ${formattedValue} (${value})` : '날짜가 정해지지 않았습니다.';
  });
};

initializeMeetingDate();
