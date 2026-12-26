// chunk() 追加输出。只有读者已滚动到底部时，面板才自动跟随最新一行。页面可取消默认下载并提供自己的文件；切换事件通知面板的打开或关闭。
const initialize = async () => {
  await customElements.whenDefined('sf-progress-run');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const run = document.querySelector('#run-output');
  run.addEventListener('sf-progress-run-toggle', (event) => docara.example.log('sf-progress-run-toggle', event.detail));
  run.addEventListener('sf-progress-run-download', (event) => {
    event.preventDefault();
    docara.example.log('sf-progress-run-download', event.detail);
  });
  let count = 0;
  const timer = setInterval(() => {
    count += 1;
    run.chunk({text: `已打包 ${count * 40} 个文件\n`});
    if (count === 30) clearInterval(timer);
  }, 600);
};

initialize();
