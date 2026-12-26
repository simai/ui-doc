// select({value}) 模拟点击（reason 为 api），返回应用结果或拒绝原因 unknown、unchanged、disabled、prevented。toggleMenu() 展开菜单和搜索两种样式的弹层。

const initialize = async () => {
  await Promise.all(['sf-language', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const picker = document.querySelector('#language-api');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  const prefix = 'language-api-select-';
  for (const button of document.querySelectorAll(`sf-button[id^="${prefix}"]`)) {
    const value = button.id.slice(prefix.length);
    button.onClick(() => {
      const result = picker.select({value});
      docara.example.log(`select({value: "${value}"})`, result);
    });
  }
  document.querySelector('#language-api-toggle')?.onClick((event) => {
    event.stopPropagation();
    picker.toggleMenu();
  });
};

initialize();
