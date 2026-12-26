// ホストはファイルをアップロードし、チップを返却しました。アップロードは完了しましたが、サーバーからは拒否されました。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-composer');
  const composer = document.querySelector('#chat-composer-files');
  if (!composer || composer.dataset.exampleReady === 'true') return;
  composer.dataset.exampleReady = 'true';
  composer.files = [
    {id: 'att_1', localId: 'f1', name: '契約.pdf', bytes: 48213, progress: null, error: ''},
    {localId: 'f2', name: '規則.docx', bytes: 1572864, progress: 0.4, error: ''},
    {localId: 'f3', name: 'スキャン.pdf', bytes: 2048, progress: null, error: '文書とは似ていない。'},
  ];
};

initialize();
