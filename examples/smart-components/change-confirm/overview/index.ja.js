// ページがホストの役割を担います。カードは変更を適用せず、イベントを送出して待ちます。少し後でホストが応答し、結果を設定します。
const initialize = async () => {
  await customElements.whenDefined('sf-confirm-change');
  const card = document.querySelector('#change-confirm-overview');
  if (!card || card.dataset.exampleReady === 'true') return;
  card.dataset.exampleReady = 'true';
  card.addEventListener('sf-confirm-change-answer', (event) => { setTimeout(() => { card.state = event.detail.accepted ? 'accepted' : 'declined'; }, 800); });
};

initialize();
