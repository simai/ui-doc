// change 提供所选条目，组件的 value 是当前值，triggerText 是字段显示的名称。只监听下拉框自身的事件，避免收到内部字段的原生事件。
const initializeViewPicker = async () => {
  const picker = document.getElementById('view-picker');
  const output = document.getElementById('view-picker-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-dropdown');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    output.value = picker.value
      ? `视图：${picker.triggerText}（${picker.value}）`
      : '尚未选择视图';
  });
};

initializeViewPicker();
