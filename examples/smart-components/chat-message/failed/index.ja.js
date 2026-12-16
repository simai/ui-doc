// ホスト自身の言葉：修正可能なミスであり、利用回数制限あり。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const failed = document.querySelector('#chat-message-failed');
  const limit = document.querySelector('#chat-message-limit');
  if (!failed || !limit || failed.dataset.exampleReady === 'true') return;
  failed.dataset.exampleReady = 'true';
  // チャットのウィンドウは、最新の回答をハイライト表示します。単独のメッセージも、そのページからハイライトされます。
  failed.classList.add('sf-chat-message--last');
  failed.message = {id: 'msg_07', role: 'assistant', status: 'failed', text: '答えが得られなかった。.'};
  limit.message = {id: 'msg_06', role: 'assistant', status: 'limit', text: '質問の月制限が終了.', limit_resets_at: '2026-12-01T00:00:00Z'};
};

initialize();
