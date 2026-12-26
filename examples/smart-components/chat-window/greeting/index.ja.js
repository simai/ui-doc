// このページに存在するホストは、このウィンドウにデータを渡し、その意図に応答します。ウィンドウ自体はどこにも移動しません。
const data = {
  "me": {
    "id": 7,
    "name": "花"
  },
  "interlocutors": [
    {
      "id": "personal",
      "kind": "personal",
      "title": "わたしの助手",
      "greeting": "会社のルールについてお尋ねするか、文書を送るか。.",
      "suggestions": [
        "休日数?",
        "旅行の仕組み?"
      ],
      "capabilities": {
        "attachments": true,
        "proposals": true,
        "memory": true
      }
    },
    {
      "id": "hr",
      "kind": "knowledge",
      "title": "写真",
      "greeting": "休暇に関する質問、スケジュール、文書.",
      "suggestions": []
    }
  ],
  "conversations": [
    {
      "id": "thr_01",
      "title": "休暇と日程変更",
      "type": "assistant",
      "interlocutor": "personal",
      "updated_at": "2026-10-22T10:15:00+03:00",
      "archived": false
    },
    {
      "id": "thr_02",
      "title": "11月のスケジュール",
      "type": "assistant",
      "interlocutor": "hr",
      "updated_at": "2026-10-21T16:40:00+03:00",
      "archived": false
    }
  ],
  "history": {
    "has_older": false
  },
  "feed_state": "ready",
  "limits": {
    "body_chars": 4000,
    "files_per_message": 5
  },
  "conversation": null,
  "messages": []
};

const initialize = async () => {
  await customElements.whenDefined('sf-chat-window');
  const chat = document.querySelector('#chat-window-greeting');
  if (!chat || chat.dataset.exampleReady === 'true') return;
  chat.dataset.exampleReady = 'true';
  chat.connectPort({
    port: 'simai.chat-port',
    version: '1.0.0',
    capabilities: ['conversation-manage'],
    raise: () => ({answer: 'unavailable', reason: 'example'}),
  });
  chat.setData(data);
};

initialize();
