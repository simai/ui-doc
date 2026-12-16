// 字段像原生单选框和复选框一样提交：单选提交一项，多选按值提交多项，无选项时不提交。重置后恢复初始值。
const initialize = async () => {
  await customElements.whenDefined('sf-input-choice');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const form = document.querySelector('#choice-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    docara.example.log('submit', {delivery: data.getAll('delivery'), targets: data.getAll('targets')});
  });
  form.addEventListener('reset', () => docara.example.log('reset', '已恢复 value 属性指定的初始值'));
};

initialize();
