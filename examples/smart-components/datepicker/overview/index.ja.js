// change は選んだ日付を、入力欄の表示形式（formattedValue）と、サーバーに渡せる YYYY-MM-DD 形式（value）の両方で通知します。
const initializeMeetingDate = async () => {
  const picker = document.getElementById('meeting-date');
  const output = document.getElementById('meeting-date-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, formattedValue} = event.detail;
    output.value = value ? `選択されました: ${formattedValue} (${value})` : '日付が選ばれていません';
  });
};

initializeMeetingDate();
