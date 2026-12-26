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
  "conversation": {
    "id": "thr_01",
    "title": "休暇と日程変更",
    "interlocutor": "personal",
    "can_send": true
  },
  "messages": [
    {
      "id": "msg_01",
      "kind": "person",
      "author": {
        "id": 7,
        "name": "花",
        "own": true
      },
      "body": "休暇は何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何日か、何?"
    },
    {
      "id": "msg_02",
      "kind": "assistant",
      "author": {
        "id": "personal",
        "name": "わたしの助手"
      },
      "status": "completed",
      "verification": "verified",
      "body": "ロシアの年次有給休暇 — 28暦日[1]. 休暇時期の変更は申請制です[2].",
      "html": "<p>ロシアの年次有給休暇 — <strong>28暦日</strong>[1]. 送付:申請後2週間以内[2].</p>",
      "sources": [
        {
          "n": 1,
          "kind": "base",
          "title": "休暇規程"
        },
        {
          "n": 2,
          "kind": "web",
          "title": "ロシア連邦労働法典第124条"
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-chat-window');
  const chat = document.querySelector('#chat-window-overview');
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
