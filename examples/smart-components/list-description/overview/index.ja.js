// 値のリンクは遷移する前に sf-list-description-navigate を送出します。ルーターを持つページはイベントをキャンセルして自分で遷移します。この例では要求をログに表示します。
const initialize = async () => {
  await customElements.whenDefined('sf-list-description');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.querySelector('sf-list-description').addEventListener('sf-list-description-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-description-navigate', event.detail);
  });
};

initialize();
