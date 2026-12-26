// datetime 값은 yyyy-mm-ddThh:mm입니다. change에 모드와 시간만의 값도 포함됩니다.
const initializeDatetime = async () => {
  const picker = document.getElementById('datepicker-datetime');
  const output = document.getElementById('datepicker-datetime-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, time} = event.detail;
    output.value = value ? `값: ${value} (시간 ${time || '선택되지 않음'})` : '선택된 값이 없습니다.';
  });
};

initializeDatetime();
