// change 事件返回字段显示格式的日期（formattedValue）和供服务器使用的 YYYY-MM-DD 日期（value）。
const initializeMeetingDate = async () => {
  const picker = document.getElementById('meeting-date');
  const output = document.getElementById('meeting-date-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, formattedValue} = event.detail;
    output.value = value ? `已选择：${formattedValue} (${value})` : '未选择日期';
  });
};

initializeMeetingDate();
