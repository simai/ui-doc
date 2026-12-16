// Le serveur simulé indique la progression pendant deux secondes et renvoie l’identifiant enregistré. « Annuler » interrompt l’envoi via le signal.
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
    reject(new DOMException('Envoi annulé', 'AbortError'));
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
