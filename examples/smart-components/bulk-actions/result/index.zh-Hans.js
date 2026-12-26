const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions']);
  const bar = document.querySelector('#bulk-run');

  bar.addEventListener('sf-bulk-actions-action', async (event) => {
    const {id, count} = event.detail;
    // 用短任务演示操作栏中的进度。
    for (let done = 1; done <= count; done += 1) {
      bar.progress({done, total: count});
      await wait(150);
    }
    // 失败的项目保持选中，操作栏提供“详情”和“重试”。
    bar.result({id, ok: count - 2, failed: [
      {id: 'p3', text: '仓库', reason: '缺少首页'},
      {id: 'p5', text: '博客', reason: '没有此栏目的权限'},
    ]});
    bar.count = 2;
  });
  bar.addEventListener('sf-bulk-actions-clear', () => {
    bar.count = 12; // 示例保留这些行的选中状态。
  });
};

start();
