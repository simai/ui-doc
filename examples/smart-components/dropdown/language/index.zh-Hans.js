// 语言是设置表单的字段。可搜索下拉框支持任意数量的语言，由页面保存并应用选择。
const initialize = async () => {
  const root = document.querySelector('[data-solution-language="dropdown"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-dropdown');
  const picker = root.querySelector('sf-dropdown');
  const result = root.querySelector('[data-language-result]');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker || !picker.value) return;
    SF.language.use(picker.value);
    root.lang = picker.value;
    result.textContent = `页面语言：${SF.language.current()}（${picker.triggerText}）`;
  });
};

initialize();
