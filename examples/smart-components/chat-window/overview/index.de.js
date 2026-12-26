// Die Seite spielt den Host: Sie übergibt dem Fenster Daten und beantwortet
// seine Aktionsanfragen. Das Fenster lädt selbst keine Daten.
const data = {
  "me": {
    "id": 7,
    "name": "Anna"
  },
  "interlocutors": [
    {
      "id": "personal",
      "kind": "personal",
      "title": "Mein Assistent",
      "greeting": "Wie kann ich helfen? Fragen Sie nach den Unternehmensrichtlinien oder senden Sie ein Dokument.",
      "suggestions": [
        "Wie viele Urlaubstage habe ich?",
        "Wie beantrage ich eine Dienstreise?"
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
      "title": "Personal",
      "greeting": "Fragen zu Urlaub, Arbeitszeiten und Dokumenten.",
      "suggestions": []
    }
  ],
  "conversations": [
    {
      "id": "thr_01",
      "title": "Urlaub und Übertragung",
      "type": "assistant",
      "interlocutor": "personal",
      "updated_at": "2026-10-22T10:15:00+03:00",
      "archived": false
    },
    {
      "id": "thr_02",
      "title": "Zeitplan für November",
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
    "title": "Urlaub und Übertragung",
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
      "body": "Wie viele Urlaubstage habe ich und kann ich sie übertragen?"
    },
    {
      "id": "msg_02",
      "kind": "assistant",
      "author": {
        "id": "personal",
        "name": "Mein Assistent"
      },
      "status": "completed",
      "verification": "verified",
      "body": "Das Beispiel zum russischen Arbeitsrecht nennt 28 Kalendertage Jahresurlaub[1]. Eine Übertragung ist auf Antrag möglich[2].",
      "html": "<p>Das Beispiel zum russischen Arbeitsrecht nennt <strong>28 Kalendertage</strong> Jahresurlaub[1]. Für eine Übertragung ist spätestens zwei Wochen vorher ein Antrag nötig[2].</p>",
      "sources": [
        {
          "n": 1,
          "kind": "base",
          "title": "Urlaubsregelung"
        },
        {
          "n": 2,
          "kind": "web",
          "title": "Russisches Arbeitsgesetzbuch, Art. 124"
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
