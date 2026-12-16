// المضيف الذي يعيش على هذه الصفحة: لا تنطبق البطاقة على أي شيء ، فهي تثير حدثًا وتنتظر. يجيب المضيف بعد لحظة ويحدد النتيجة.
const initialize = async () => {
  await customElements.whenDefined('sf-confirm-change');
  const card = document.querySelector('#change-confirm-overview');
  if (!card || card.dataset.exampleReady === 'true') return;
  card.dataset.exampleReady = 'true';
  card.addEventListener('sf-confirm-change-answer', (event) => { setTimeout(() => { card.state = event.detail.accepted ? 'accepted' : 'declined'; }, 800); });
};

initialize();
