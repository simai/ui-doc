// 每次点击后依次触发 input 和 change。detail 包含新值、值列表、点击的选项及其选中状态。
const initialize = async () => {
  await customElements.whenDefined('sf-input-choice');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const field = document.querySelector('#choice-events');
  for (const type of ['input', 'change']) {
    field.addEventListener(type, (event) => {
      const {value, values, item, checked} = event.detail ?? {};
      docara.example.log(type, {value, values, item: item?.value, checked});
    });
  }
};

initialize();
