// 업로더는 2초간 진행 상황을 알린 뒤 저장 결과를 반환해 서버를 모의 실행합니다.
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
    reject(new DOMException('전송이 취소되었습니다.', 'AbortError'));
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
