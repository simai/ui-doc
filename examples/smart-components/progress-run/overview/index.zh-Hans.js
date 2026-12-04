// 宿主使用 step() 更新各步骤，用 chunk() 追加输出，并处理取消、重试和隐藏。这里用定时器模拟创建网站的任务。
const STEPS = [
  {id: 'dns', title: '网站地址', state: 'waiting'},
  {id: 'files', title: '网站文件', state: 'waiting'},
  {id: 'db', title: '数据库', state: 'waiting'},
  {id: 'ssl', title: '证书', state: 'waiting'},
];
const OUTPUT = {dns: 'DNS：正常', files: '正在复制 120 个文件…完成', db: '正在创建数据表…完成', ssl: '证书已签发'};

const initialize = async () => {
  await customElements.whenDefined('sf-progress-run');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const run = document.querySelector('#run-overview');
  let timer = null;
  const start = () => {
    clearTimeout(timer);
    run.steps = STEPS.map((step) => ({...step}));
    run.setAttribute('run-state', 'auto');
    run.removeAttribute('result-text');
    run.clear();
    run.chunk({text: '$ create-site shop\n'});
    let index = 0;
    const next = () => {
      if (index > 0) {
        const done = STEPS[index - 1].id;
        run.step({id: done, state: 'done', duration: 900});
        run.chunk({text: `${OUTPUT[done]}\n`});
      }
      if (index === STEPS.length) {
        run.setAttribute('result-text', '网站已创建');
        return;
      }
      run.step({id: STEPS[index].id, state: 'running', started: new Date().toISOString()});
      index += 1;
      timer = setTimeout(next, 900);
    };
    next();
  };
  run.addEventListener('sf-progress-run-cancel', (event) => {
    docara.example.log('sf-progress-run-cancel', event.detail);
    clearTimeout(timer);
    run.setAttribute('run-state', 'cancelled');
  });
  run.addEventListener('sf-progress-run-retry', (event) => {
    docara.example.log('sf-progress-run-retry', event.detail);
    start();
  });
  run.addEventListener('sf-progress-run-close', (event) => {
    event.preventDefault();
    docara.example.log('sf-progress-run-close', event.detail);
    start();
  });
  start();
};

initialize();
