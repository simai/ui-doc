// 日期时间模式的值采用 yyyy-mm-ddThh:mm；change 事件还返回模式和单独的时间值。
const initializeDatetime = async () => {
  const picker = document.getElementById('datepicker-datetime');
  const output = document.getElementById('datepicker-datetime-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, time} = event.detail;
    output.value = value ? `当前值：${value}（时间：${time || '未选择'}）` : '尚未选择';
  });
};

initializeDatetime();
