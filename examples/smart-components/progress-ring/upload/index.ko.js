// 모의 업로드에서 파일 하나를 처리하는 데 3분의 1초가 걸립니다.
const files = ['계약서.pdf', '견적서.xlsx', '계획.png', '확인서.docx'];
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
      state.textContent = `불러오는 중 ${file}`;
      await upload(file);
      ring.chunk({done: index + 1, total: files.length});
    }
    ring.setAttribute('status', 'success');
    ring.setAttribute('value-text', '업로드한 파일');
    state.textContent = '업로드한 파일';
  });
};

initialize();
