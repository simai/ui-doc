// 호스트가 파일을 업로드하고 완료, 업로드
// 중, 서버 거부 상태의 칩을 돌려줍니다.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-composer');
  const composer = document.querySelector('#chat-composer-files');
  if (!composer || composer.dataset.exampleReady === 'true') return;
  composer.dataset.exampleReady = 'true';
  composer.files = [
    {id: 'att_1', localId: 'f1', name: '계약서.pdf', bytes: 48213, progress: null, error: ''},
    {localId: 'f2', name: '규정.docx', bytes: 1572864, progress: 0.4, error: ''},
    {localId: 'f3', name: '스캔.pdf', bytes: 2048, progress: null, error: '문서와 비슷하지 않다.'},
  ];
};

initialize();
