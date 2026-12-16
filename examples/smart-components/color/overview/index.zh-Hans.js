// 并排比较指定颜色和继承颜色：第一个字段有自己的值，第二个未设置值，显示继承的颜色。
const initializeColourExample = async () => {
  const status = document.getElementById('colour-status');
  if (!status || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-color');
  for (const colour of document.querySelectorAll('#brand-colour, #accent-colour')) {
    colour.addEventListener('change', (event) => {
      // 清空值后恢复继承的颜色。与写入相同的颜色值不同，只有继承值会随主题变化。
      const {name, value} = event.detail;
      status.textContent = value ? `${name}: ${value}` : `${name}：继承值`;
    });
  }
};

initializeColourExample();
