// يمرّر المضيف البيانات إلى النافذة ويستجيب لإجراءاتها.
const data = {
  "me": {
    "id": 7,
    "name": "ليلى"
  },
  "interlocutors": [
    {
      "id": "personal",
      "kind": "personal",
      "title": "مساعدي",
      "greeting": "كيف أساعدك؟ اسأل عن سياسات الشركة أو أرسل مستندًا.",
      "suggestions": [
        "كم يومًا للإجازة؟",
        "كيف أطلب رحلة عمل؟"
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
      "title": "الموارد البشرية",
      "greeting": "أسئلة عن الإجازات والجداول والمستندات.",
      "suggestions": []
    }
  ],
  "conversations": [
    {
      "id": "thr_01",
      "title": "الإجازة وتغيير موعدها",
      "type": "assistant",
      "interlocutor": "personal",
      "updated_at": "2026-10-22T10:15:00+03:00",
      "archived": false
    },
    {
      "id": "thr_02",
      "title": "جدول نوفمبر",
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
    "title": "الإجازة وتغيير موعدها",
    "interlocutor": "personal",
    "can_send": true
  },
  "messages": [
    {
      "id": "msg_01",
      "kind": "person",
      "author": {
        "id": 7,
        "name": "ليلى",
        "own": true
      },
      "body": "كم يومًا للإجازة السنوية؟ وهل يمكن تغيير موعدها؟"
    },
    {
      "id": "msg_02",
      "kind": "assistant",
      "author": {
        "id": "personal",
        "name": "مساعدي"
      },
      "status": "completed",
      "verification": "verified",
      "body": "في سياسة الشركة التجريبية، الإجازة السنوية 28 يومًا تقويميًا[1]. يمكن طلب تغيير الموعد[2].",
      "html": "<p>في سياسة الشركة التجريبية، الإجازة السنوية <strong>28 يومًا تقويميًا</strong>[1]. لتغيير الموعد، قدّم طلبًا قبل أسبوعين على الأقل[2].</p>",
      "sources": [
        {
          "n": 1,
          "kind": "base",
          "title": "سياسة الإجازات"
        },
        {
          "n": 2,
          "kind": "web",
          "title": "دليل الموارد البشرية، تغيير موعد الإجازة"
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
