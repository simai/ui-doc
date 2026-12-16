// 模拟服务器上传两秒并报告进度，然后返回已保存的 ID。点击“取消”可通过信号中止上传。
const pretendUpload = (file, {signal, onProgress}) => new Promise((resolve, reject) => {
  let done = 0;
  const timer = setInterval(() => {
    done = Math.min(file.size, done + Math.ceil(file.size / 10));
    onProgress(done, file.size);
    if (done >= file.size) {
      clearInterval(timer);
      resolve({value: `img-${Date.now()}`, href: URL.createObjectURL(file)});
    }
  }, 200);
  signal.addEventListener('abort', () => {
    clearInterval(timer);
    reject(new DOMException('传输已取消', 'AbortError'));
  });
});

const initializeUploadExample = async () => {
  await customElements.whenDefined('sf-input-image');
  const field = document.getElementById('image-upload');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.uploader = pretendUpload;
};

initializeUploadExample();
