// 向导发出 sf-wizard-submit，宿主取消默认提交，将步骤标记为进行中并写入结果。第一次模拟失败以显示“重试”，第二次成功。
const initialize = async () => {
  await customElements.whenDefined('sf-wizard');
  const wizard = document.querySelector('#wizard-import');
  if (!wizard || wizard.dataset.exampleReady === 'true') return;
  wizard.dataset.exampleReady = 'true';
  let attempts = 0;
  wizard.addEventListener('sf-wizard-submit', (event) => {
    docara.example.log('sf-wizard-submit', {step: event.detail.step, action: event.detail.action});
    if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
    event.preventDefault();
    const step = wizard.querySelector('sf-wizard-step[name="run"]');
    step.setAttribute('state', 'running');
    step.setAttribute('message', '正在添加联系人…');
    attempts += 1;
    setTimeout(() => {
      if (attempts === 1) {
        step.setAttribute('message', '服务器未响应，请重试。');
        step.setAttribute('state', 'error');
      } else {
        step.setAttribute('message', '已添加 124 位联系人。');
        step.setAttribute('state', 'done');
      }
    }, 1500);
  });
};

initialize();
