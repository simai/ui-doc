// 每个文件的模拟上传耗时约三分之一秒。
const files = ['合同.pdf', '预算表.xlsx', '计划.png', '验收单.docx'];
const upload = () => new Promise((resolve) => setTimeout(resolve, 350));

const initialize = async () => {
  await customElements.whenDefined('sf-progress-ring');
  const ring = document.querySelector('#progress-ring-upload');
  const state = document.querySelector('#progress-ring-upload-state');
  if (!ring || ring.dataset.exampleReady === 'true') return;
  ring.dataset.exampleReady = 'true';

  document.querySelector('#progress-ring-upload-start').addEventListener('click', async () => {
    ring.removeAttribute('status');
    ring.removeAttribute('value-text');
    ring.setAttribute('value', '0');
    for (const [index, file] of files.entries()) {
      state.textContent = `正在上传 ${file}`;
      await upload(file);
      ring.chunk({done: index + 1, total: files.length});
    }
    ring.setAttribute('status', 'success');
    ring.setAttribute('value-text', '文件已上传');
    state.textContent = '文件已上传';
  });
};

initialize();
