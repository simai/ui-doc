// A host that lives on this page: it hands the window its data and answers
// its intents. The window itself goes nowhere.
const data = {
  "me": {
    "id": 7,
    "name": "Anna"
  },
  "interlocutors": [
    {
      "id": "personal",
      "kind": "personal",
      "title": "My assistant",
      "greeting": "How can I help? Ask about company policies or send a document.",
      "suggestions": [
        "How many vacation days do I get?",
        "How do I arrange a business trip?"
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
      "title": "HR",
      "greeting": "Questions about vacation, schedules, and documents.",
      "suggestions": []
    }
  ],
  "conversations": [
    {
      "id": "thr_01",
      "title": "Vacation and rescheduling",
      "type": "assistant",
      "interlocutor": "personal",
      "updated_at": "2026-10-22T10:15:00+03:00",
      "archived": false
    },
    {
      "id": "thr_02",
      "title": "November schedule",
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
    "title": "Vacation and rescheduling",
    "interlocutor": "personal",
    "can_send": true
  },
  "messages": [
    {
      "id": "msg_01",
      "kind": "person",
      "author": {
        "id": 7,
        "name": "Anna",
        "own": true
      },
      "body": "How many vacation days do I get, and can I reschedule them?"
    },
    {
      "id": "msg_02",
      "kind": "assistant",
      "author": {
        "id": "personal",
        "name": "My assistant"
      },
      "status": "completed",
      "verification": "verified",
      "body": "Annual vacation — 28 calendar days[1]. Submit a request to reschedule[2].",
      "html": "<p>Annual vacation — <strong>28 calendar days</strong>[1]. To reschedule, submit a request at least two weeks in advance[2].</p>",
      "sources": [
        {
          "n": 1,
          "kind": "base",
          "title": "Vacation policy"
        },
        {
          "n": 2,
          "kind": "web",
          "title": "Labor Code, Article 124"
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
