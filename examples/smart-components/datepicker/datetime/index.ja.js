// datetime モードのとき、値は yyyy-mm-ddThh:mm です。変更はモードおよび時間のみを含みます。
const initializeDatetime = async () => {
  const picker = document.getElementById('datepicker-datetime');
  const output = document.getElementById('datepicker-datetime-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, time} = event.detail;
    output.value = value ? `値: ${value} (時間 ${time || '選択されていません'})` : '値が選ばれていません';
  });
};

initializeDatetime();
